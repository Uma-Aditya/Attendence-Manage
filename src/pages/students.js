import { state } from '../state.js';
import { showToast } from '../utils/toast.js';
import { confirmAction, closeModal } from '../utils/confirm.js';
import { getAttendanceThreshold } from './settings.js';
import { escapeHtml } from '../utils/sanitize.js';

export async function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '', raw: false });

    if (rows.length === 0) return showToast("File is empty", "error");
    const headers = Object.keys(rows[0]).map(h => h.toLowerCase());

    const rc = headers.find(h => ['roll number', 'roll no', 'rollno', 'roll_no'].includes(h));
    const nc = headers.find(h => ['name', 'student name'].includes(h));
    const yc = headers.find(h => ['year', 'batch', 'year/batch'].includes(h));
    const sc = headers.find(h => ['section', 'class', 'sec'].includes(h));

    if (!rc || !nc || !yc || !sc) {
        showToast("Missing required columns in Excel header", "error");
        return;
    }

    let validRows = [];
    rows.forEach(r => {
        let r_keys = Object.keys(r);
        let getv = (c) => r[r_keys[headers.indexOf(c)]]?.trim();
        let roll = getv(rc), name = getv(nc), yr = getv(yc), sec = getv(sc);
        if (roll && name) validRows.push({ roll_no: roll, name, yearLabel: yr, sectionLabel: sec });
    });

    validRows.sort((a, b) => {
        if (a.yearLabel !== b.yearLabel) return a.yearLabel.localeCompare(b.yearLabel);
        if (a.sectionLabel !== b.sectionLabel) return a.sectionLabel.localeCompare(b.sectionLabel);
        return a.roll_no.localeCompare(b.roll_no);
    });

    state.pendingImportData = validRows;
    const uniqueY = new Set(validRows.map(r => r.yearLabel)).size;
    const uniqueS = new Set(validRows.map(r => r.yearLabel + '|' + r.sectionLabel)).size;

    document.getElementById('uploadPreview').classList.remove('hidden');
    document.getElementById('previewStats').textContent = `Found: ${uniqueY} years, ${uniqueS} sections, ${validRows.length} students`;

    const tbody = document.getElementById('previewTableBody');
    let h = '';
    validRows.slice(0, 50).forEach(r => {
        h += `<tr><td>${escapeHtml(r.roll_no)}</td><td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.yearLabel)}</td><td>${escapeHtml(r.sectionLabel)}</td></tr>`;
    });
    if (validRows.length > 50) h += `<tr><td colspan="4" class="text-center text-text3 italic">...and ${validRows.length - 50} more</td></tr>`;
    tbody.innerHTML = h;
}

export async function confirmImport() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    showToast("Importing students...", "info");
    try {
        const data = state.pendingImportData;
        let yearsSet = new Set(data.map(r => r.yearLabel).filter(x => x));
        let yearMap = {};
        for (const l of yearsSet) {
            const { data: yData, error: yErr } = await _sb.from('years').upsert({ label: l }, { onConflict: 'label' }).select();
            if (yErr) throw yErr;
            if (yData && yData[0]) yearMap[l] = yData[0].id;
        }

        let secSet = new Set(data.map(r => r.yearLabel + '|' + r.sectionLabel));
        let sectionMap = {};
        for (const key of secSet) {
            const [yL, sL] = key.split('|');
            if (yL && sL && yearMap[yL]) {
                const { data: sData, error: sErr } = await _sb.from('sections').upsert({ year_id: yearMap[yL], label: sL }, { onConflict: 'year_id,label' }).select();
                if (sErr) throw sErr;
                if (sData && sData[0]) sectionMap[key] = sData[0].id;
            }
        }

        const studentsArray = data.map(r => ({
            roll_no: r.roll_no,
            name: r.name,
            year_id: yearMap[r.yearLabel] || null,
            section_id: sectionMap[r.yearLabel + '|' + r.sectionLabel] || null
        }));

        const chunks = [];
        for (let i = 0; i < studentsArray.length; i += 100) chunks.push(studentsArray.slice(i, i + 100));

        for (const chunk of chunks) {
            const { error } = await _sb.from('students').upsert(chunk, { onConflict: 'roll_no' });
            if (error) throw error;
        }

        showToast(`Successfully imported ${studentsArray.length} students`, "success");
        document.getElementById('uploadPreview').classList.add('hidden');
        document.getElementById('excelFile').value = '';
        if (typeof window.loadYears === 'function') {
            window.loadYears();
        }
        loadStudentsTable();
        if (typeof window.loadDashboard === 'function') {
            window.loadDashboard();
        }
    } catch (e) {
        showToast(e.message, "error");
    }
}

export function cancelImport() {
    state.pendingImportData = [];
    document.getElementById('uploadPreview').classList.add('hidden');
    document.getElementById('excelFile').value = '';
}

export async function loadStudentsTable(yearId = null, sectionId = null, search = '') {
    const _sb = window._sb;
    if (!_sb) return;
    search = search.toLowerCase();

    const tbody = document.getElementById('studentsTableBody');
    if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="6" class="py-6">
              <div class="flex flex-col gap-3">
                <div class="skeleton-loader h-[22px] w-full"></div>
                <div class="skeleton-loader h-[22px] w-full opacity-80"></div>
                <div class="skeleton-loader h-[22px] w-full opacity-60"></div>
                <div class="skeleton-loader h-[22px] w-full opacity-40"></div>
              </div>
            </td>
          </tr>
        `;
    }

    let q = _sb.from('students').select('*, years(label), sections(label)').order('roll_no');
    if (yearId) q = q.eq('year_id', yearId);
    if (sectionId) q = q.eq('section_id', sectionId);

    const { data: stds, error } = await q;
    if (error) return showToast(error.message, "error");

    // Update quick stats
    const totalEl = document.getElementById('statTotalStudents');
    const secEl = document.getElementById('statTotalSections');
    if (totalEl) totalEl.textContent = stds ? stds.length : 0;
    if (secEl) {
        const uniqueSecs = new Set((stds || []).map(s => s.section_id).filter(Boolean));
        secEl.textContent = uniqueSecs.size || '—';
    }

    let h = '';
    if (!stds || stds.length === 0) {
        h = `<tr>
            <td colspan="6" class="py-12 text-center select-none">
              <div class="flex flex-col items-center justify-center gap-3">
                <svg class="w-16 h-16 text-accent opacity-18"><use href="#doodle-students"/></svg>
                <div class="text-[14.5px] font-medium text-text-primary">No students found.</div>
                <div class="text-[12px] text-text-secondary">Upload your first roster.</div>
              </div>
            </td>
          </tr>`;
    } else {
        for (const s of stds) {
            if (search && !s.name.toLowerCase().includes(search) && !s.roll_no.toLowerCase().includes(search)) continue;
            
            const safeRoll = escapeHtml(s.roll_no);
            const safeName = escapeHtml(s.name);
            const safeYear = escapeHtml(s.years?.label || '—');
            const safeSection = escapeHtml(s.sections?.label || '—');
            const safeId = escapeHtml(s.id);
            
            h += `<tr>
        <td><span class="roll-badge">${safeRoll}</span></td>
        <td>${safeName}</td>
        <td>${safeYear}</td>
        <td>${safeSection}</td>
        <td id="att_pct_${safeId}">—</td>
        <td><button class="btn-secondary btn-small" onclick="window.showStudentModal('${safeId}')">View</button></td>
      </tr>`;
        }
    }
    document.getElementById('studentsTableBody').innerHTML = h;

    if (stds && stds.length > 0) {
        const ids = stds.map(s => s.id);
        const { data: recs, error: recsErr } = await _sb.from('attendance_records').select('student_id, p1, p2, p3, p4, p5, p6, p7').in('student_id', ids);
        if (recsErr) return showToast(recsErr.message, "error");
        if (recs) {
            let stats = {};
            recs.forEach(r => {
                if (!stats[r.student_id]) stats[r.student_id] = { t: 0, p: 0 };
                stats[r.student_id].t += 7;
                stats[r.student_id].p += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
            });
            stds.forEach(s => {
                let el = document.getElementById(`att_pct_${s.id}`);
                if (el) {
                    if (!stats[s.id] || stats[s.id].t === 0) el.innerHTML = `<span class="badge badge-yellow">No Data</span>`;
                    else {
                        const threshold = getAttendanceThreshold();
                        let pct = (stats[s.id].p / stats[s.id].t) * 100;
                        let cls = pct >= threshold ? 'badge-green' : (pct >= (threshold - 10) ? 'badge-yellow' : 'badge-red');
                        el.innerHTML = `<span class="badge ${cls}">${pct.toFixed(1)}%</span>`;
                    }
                }
            });
        }
    }
}

export function filterStudentTable() {
    const yId = document.getElementById('filterStudentYear').value;
    const sId = document.getElementById('filterStudentSection').value;
    const srh = document.getElementById('filterStudentName').value;
    loadStudentsTable(yId, sId, srh);
}

export async function showStudentModal(id) {
    const _sb = window._sb;
    if (!_sb) return;
    state.currentStudentId = id;
    const { data: s, error } = await _sb.from('students').select('*, years(label), sections(label)').eq('id', id).single();
    if (error) return showToast(error.message, "error");
    if (!s) return;

    document.getElementById('studentModalTitle').textContent = s.name;
    const safeRoll = escapeHtml(s.roll_no);
    const safeYear = escapeHtml(s.years?.label || '—');
    const safeSection = escapeHtml(s.sections?.label || '—');

    let html = `
    <div class="flex flex-col gap-2 mb-4 bg-bg3 border border-border p-4 rounded-lg">
      <div class="flex justify-between"><span class="text-text2 uppercase text-[12px] font-bold">Roll Number</span> <span class="font-mono text-[14px] text-text1">${safeRoll}</span></div>
      <div class="flex justify-between"><span class="text-text2 uppercase text-[12px] font-bold">Year</span> <span class="text-[14px] text-text1">${safeYear}</span></div>
      <div class="flex justify-between"><span class="text-text2 uppercase text-[12px] font-bold">Section</span> <span class="text-[14px] text-text1">${safeSection}</span></div>
    </div>
    <h3 class="font-bold text-[14px] mb-2 uppercase text-text2">Recent Sessions</h3>
    <div class="overflow-y-auto max-h-[200px] border border-border rounded">
      <table class="data-table"><tbody>
  `;

    const { data: recs, error: recsErr } = await _sb.from('attendance_records').select('*, attendance_sessions(date, subject)').eq('student_id', id).order('attendance_sessions(date)', { ascending: false }).limit(10);
    if (recsErr) return showToast(recsErr.message, "error");

    if (recs && recs.length > 0) {
        recs.forEach(r => {
            let pc = [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
            let dStr = escapeHtml(window.formatDateDisplay(r.attendance_sessions?.date));
            let safeSubj = escapeHtml(r.attendance_sessions?.subject || '—');
            html += `<tr><td>${dStr}</td><td>${safeSubj}</td><td>${pc}/7 Present</td></tr>`;
        });
    } else {
        html += `<tr><td colspan="3" class="empty-state-message text-text3 py-4 text-[13px]">No recent attendance records.</td></tr>`;
    }
    html += `</tbody></table></div>`;

    document.getElementById('studentModalBody').innerHTML = html;
    document.getElementById('modalOverlay').classList.remove('hidden');
    document.getElementById('studentModal').classList.remove('hidden');
    setTimeout(() => { if (document.body) document.body.dataset.modalObj = "1"; document.querySelectorAll('.modal').forEach(m => m.parentNode.classList.add('modal-open')); }, 10);
}

export function deleteStudent() {
    const _sb = window._sb;
    if (!_sb || !state.currentStudentId) return;
    confirmAction('Remove Student?', 'Are you sure you want to completely remove this student and their attendance records?', async () => {
        if (!navigator.onLine) return showToast("No internet connection", "error");
        const { error } = await _sb.from('students').delete().eq('id', state.currentStudentId);
        if (error) return showToast(error.message, "error");
        showToast("Student removed", "success");
        closeModal();
        loadStudentsTable();
        if (typeof window.loadDashboard === 'function') {
            window.loadDashboard();
        }
    });
}

// Bind to window
window.handleExcelUpload = handleExcelUpload;
window.confirmImport = confirmImport;
window.cancelImport = cancelImport;
window.loadStudentsTable = loadStudentsTable;
window.filterStudentTable = filterStudentTable;
window.showStudentModal = showStudentModal;
window.deleteStudent = deleteStudent;
