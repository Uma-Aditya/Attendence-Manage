import { state } from '../state.js';
import { showToast } from '../utils/toast.js';
import { confirmAction, closeModal } from '../utils/confirm.js';
import { getAttendanceThreshold } from './settings.js';
import { escapeHtml } from '../utils/sanitize.js';

export async function loadAttendanceRecords() {
    const _sb = window._sb;
    if (!_sb) return;
    const yId = document.getElementById('viewYear').value;
    const sId = document.getElementById('viewSection').value;
    const dFrom = document.getElementById('viewDateFrom').value;
    const dTo = document.getElementById('viewDateTo').value;

    const tbody = document.getElementById('recordsTableBody');
    if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="8" class="py-6">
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

    let q = _sb.from('attendance_sessions').select('*, sections(label, years(label))').order('date', { ascending: false });

    if (sId) q = q.eq('section_id', sId);
    else if (yId) {
        const { data: secs } = await _sb.from('sections').select('id').eq('year_id', yId);
        if (secs && secs.length > 0) q = q.in('section_id', secs.map(s => s.id));
        else q = q.in('section_id', ['00000000-0000-0000-0000-000000000000']);
    }

    if (dFrom) q = q.gte('date', dFrom);
    if (dTo) q = q.lte('date', dTo);

    const { data: sessions, error } = await q;
    if (error) return showToast(error.message, "error");

    if (!sessions || sessions.length === 0) {
        tbody.innerHTML = `<tr>
            <td colspan="8" class="py-12 text-center select-none">
              <div class="flex flex-col items-center justify-center gap-3">
                <svg class="w-16 h-16 text-accent opacity-18"><use href="#doodle-book"/></svg>
                <div class="text-[14.5px] font-medium text-text-primary">No sessions found for these filters.</div>
                <div class="text-[12px] text-text-secondary">Select another date range or section.</div>
              </div>
            </td>
          </tr>`;
        state._lastFilteredRecordsForExport = [];
        return;
    }

    const sessionIds = sessions.map(s => s.id);
    const { data: allRecs, error: recsErr } = await _sb.from('attendance_records')
        .select('session_id, p1,p2,p3,p4,p5,p6,p7')
        .in('session_id', sessionIds);
    if (recsErr) return showToast(recsErr.message, "error");

    const recsBySession = {};
    if (allRecs) {
        allRecs.forEach(r => {
            if (!recsBySession[r.session_id]) recsBySession[r.session_id] = [];
            recsBySession[r.session_id].push(r);
        });
    }

    let h = '';
    for (const ses of sessions) {
        const recs = recsBySession[ses.id] || [];
        let pres = 0, abs = 0;
        recs.forEach(r => {
            const hasAny = (r.p1 || r.p2 || r.p3 || r.p4 || r.p5 || r.p6 || r.p7);
            if (hasAny) pres++; else abs++;
        });
        
        const threshold = getAttendanceThreshold();
        let pct = recs.length > 0 ? (pres / recs.length) * 100 : 0;
        let cCls = pct >= threshold ? 'badge-green' : (pct >= (threshold - 10) ? 'badge-yellow' : 'badge-red');

        const dateStr = escapeHtml(window.formatDateDisplay(ses.date));
        const yearLabel = escapeHtml(ses.sections?.years?.label || '—');
        const sectionLabel = escapeHtml(ses.sections?.label || '—');
        const subject = escapeHtml(ses.subject || '—');
        const safeSesId = escapeHtml(ses.id);

        h += `<tr>
       <td>${dateStr}</td>
       <td>${yearLabel}</td>
       <td>${sectionLabel}</td>
       <td>${subject}</td>
       <td>${pres}</td>
       <td>${abs}</td>
       <td><span class="badge ${cCls}">${pct.toFixed(1)}%</span></td>
       <td>
         <div class="flex items-center gap-1.5">
           <button class="btn-icon-sm" title="Edit Session" onclick="window.openEditModal('${safeSesId}')"
             style="background:rgba(199,155,74,0.12);border:1px solid rgba(199,155,74,0.25);color:#C79B4A;width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.15s">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
           </button>
           <button class="btn-icon-sm" title="Delete Session" onclick="window.quickDeleteSession('${safeSesId}')"
             style="background:rgba(176,64,64,0.1);border:1px solid rgba(176,64,64,0.2);color:#B04040;width:30px;height:30px;border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.15s">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
           </button>
         </div>
       </td>
     </tr>`;
    }
    tbody.innerHTML = h;
    state._lastFilteredRecordsForExport = sessions;
}

export async function openEditModal(sessionId) {
    const _sb = window._sb;
    if (!_sb) return;
    state.currentEditSessionId = sessionId;

    const { data: ses, error: sesErr } = await _sb.from('attendance_sessions').select('*, sections(label, years(label))').eq('id', sessionId).single();
    if (sesErr) return showToast(sesErr.message, "error");

    const { data: recs, error: recsErr } = await _sb.from('attendance_records').select('*, students(roll_no, name)').eq('session_id', sessionId);
    if (recsErr) return showToast(recsErr.message, "error");

    if (recs) {
        recs.sort((a, b) => (a.students?.roll_no || '').localeCompare(b.students?.roll_no || ''));
    }

    state.currentEditRecords = recs || [];

    const sesYearLabel = escapeHtml(ses.sections?.years?.label || '—');
    const sesSectionLabel = escapeHtml(ses.sections?.label || '—');
    const sesDate = escapeHtml(window.formatDateDisplay(ses.date));
    const sesSubject = escapeHtml(ses.subject || '—');

    let html = `<div class="mb-4 bg-bg3 border border-border p-4 rounded-lg">
     <div class="flex justify-between mb-1"><span class="text-text2 uppercase text-[12px] font-bold">Class</span> <span class="text-text1">${sesYearLabel} | ${sesSectionLabel}</span></div>
     <div class="flex justify-between mb-1"><span class="text-text2 uppercase text-[12px] font-bold">Date</span> <span class="text-text1 font-mono">${sesDate}</span></div>
     <div class="flex justify-between"><span class="text-text2 uppercase text-[12px] font-bold">Subject</span> <span class="text-text1">${sesSubject}</span></div>
  </div>`;

    html += `<table class="attendance-table w-full text-[13px]">
    <thead class="bg-bg3"><tr><th class="w-[100px]">Roll No</th><th>Name</th><th class="text-center">P1</th><th class="text-center">P2</th><th class="text-center">P3</th><th class="text-center">P4</th><th class="text-center">P5</th><th class="text-center">P6</th><th class="text-center">P7</th></tr></thead>
    <tbody>`;

    state.currentEditRecords.forEach(r => {
        const rollLast2 = escapeHtml((r.students?.roll_no || '').slice(-2) || '—');
        const studentName = escapeHtml(r.students?.name || '—');
        const safeRecordId = escapeHtml(r.id);

        html += `<tr>
      <td class="font-mono text-text2">${rollLast2}</td>
      <td class="whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px]">${studentName}</td>`;
        for (let i = 1; i <= 7; i++) {
            let isP = r['p' + i];
            let btnC = isP ? 'present' : 'absent';
            let btnT = isP ? 'P' + i + ' ✓' : 'P' + i + ' ✗';
            html += `<td class="text-center"><button id="edit_p${i}_${safeRecordId}" class="edit-period-btn w-[40px] ${btnC}" onclick="window.toggleEditPeriod('${safeRecordId}', ${i})">${btnT}</button></td>`;
        }
        html += `</tr>`;
    });
    html += `</tbody></table>`;

    document.getElementById('editModalBody').innerHTML = html;
    document.getElementById('modalOverlay').classList.remove('hidden');
    document.getElementById('editModal').classList.remove('hidden');
    setTimeout(() => { if (document.body) document.body.dataset.modalObj = "1"; document.querySelectorAll('.modal').forEach(m => m.parentNode.classList.add('modal-open')); }, 10);
}

export function toggleEditPeriod(recordId, pNum) {
    let rec = state.currentEditRecords.find(r => r.id === recordId);
    if (rec) {
        rec['p' + pNum] = !rec['p' + pNum];
        let btn = document.getElementById(`edit_p${pNum}_${recordId}`);
        if (btn) {
            if (rec['p' + pNum]) {
                btn.className = 'edit-period-btn w-[40px] present';
                btn.textContent = 'P' + pNum + ' ✓';
            } else {
                btn.className = 'edit-period-btn w-[40px] absent';
                btn.textContent = 'P' + pNum + ' ✗';
            }
        }
    }
}

export async function saveEditedAttendance() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    showToast("Saving changes...", "info");
    try {
        const { data: { session } } = await _sb.auth.getSession();
        let adminId = session?.user?.id || null;

        // Verify if the admin profile exists in public.admin_profiles to prevent foreign key violations
        if (adminId) {
            const { data: prof, error: profErr } = await _sb.from('admin_profiles').select('id').eq('id', adminId).maybeSingle();
            if (profErr || !prof) {
                adminId = null;
            }
        }

        const payload = state.currentEditRecords.map(r => ({
            id: r.id,
            session_id: r.session_id,
            student_id: r.student_id,
            p1: r.p1, p2: r.p2, p3: r.p3, p4: r.p4, p5: r.p5, p6: r.p6, p7: r.p7,
            last_edited_by: adminId,
            last_edited_at: new Date().toISOString()
        }));

        const chunks = [];
        for (let i = 0; i < payload.length; i += 50) chunks.push(payload.slice(i, i + 50));

        for (const c of chunks) {
            const { error } = await _sb.from('attendance_records').upsert(c, { onConflict: 'id' });
            if (error) throw error;
        }

        showToast("Attendance updated", "success");
        closeModal();
        loadAttendanceRecords();
    } catch (e) {
        showToast(e.message, "error");
    }
}

export function deleteAttendanceRecord() {
    const _sb = window._sb;
    if (!_sb || !state.currentEditSessionId) return;
    confirmAction('Delete Session?', 'Delete this entire attendance session?.', async () => {
        if (!navigator.onLine) return showToast("No internet connection", "error");
        const { error } = await _sb.from('attendance_sessions').delete().eq('id', state.currentEditSessionId);
        if (error) return showToast(error.message, "error");
        showToast("Session deleted", "success");
        closeModal();
        loadAttendanceRecords();
        if (typeof window.loadDashboard === 'function') {
            window.loadDashboard();
        }
    });
}

// Quick-delete directly from the table row (without opening edit modal)
export function quickDeleteSession(sessionId) {
    const _sb = window._sb;
    if (!_sb || !sessionId) return;
    confirmAction('Delete Session?', 'This will permanently remove this attendance session and all its records.', async () => {
        if (!navigator.onLine) return showToast("No internet connection", "error");
        const { error } = await _sb.from('attendance_sessions').delete().eq('id', sessionId);
        if (error) return showToast(error.message, "error");
        showToast("Session deleted", "success");
        loadAttendanceRecords();
        if (typeof window.loadDashboard === 'function') window.loadDashboard();
    });
}

// Bind to window
window.loadAttendanceRecords = loadAttendanceRecords;
window.openEditModal = openEditModal;
window.toggleEditPeriod = toggleEditPeriod;
window.saveEditedAttendance = saveEditedAttendance;
window.deleteAttendanceRecord = deleteAttendanceRecord;
window.quickDeleteSession = quickDeleteSession;
