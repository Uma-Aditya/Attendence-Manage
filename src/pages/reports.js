import { state } from '../state.js';
import { showToast } from '../utils/toast.js';
import { escapeHtml } from '../utils/sanitize.js';

export function selectReportType(type) {
    document.querySelectorAll('#report-type-section, #report-type-student, #report-type-low').forEach(c => {
        c.classList.remove('border-accent', 'bg-accent-subtle');
    });
    const clicked = document.getElementById(`report-type-${type}`);
    if (clicked) clicked.classList.add('border-accent', 'bg-accent-subtle');

    const stdGroup = document.getElementById('studentSearchReportGroup');
    if (type === 'student') {
        stdGroup?.classList.remove('hidden');
    } else {
        stdGroup?.classList.add('hidden');
    }
    state._selectedReportType = type;
}

export async function generateReport() {
    const _sb = window._sb;
    if (!_sb) return;
    const yId = document.getElementById('reportYear').value;
    const sId = document.getElementById('reportSection').value;
    const dFrom = document.getElementById('reportFrom').value;
    const dTo = document.getElementById('reportTo').value;
    const stdSearch = document.getElementById('reportStudentSearch')?.value.trim().toLowerCase();

    if (!yId) return showToast("Select a Year to generate a report", "error");

    document.getElementById('reportContent').style.display = 'grid';
    document.getElementById('reportTableBody').innerHTML = `
      <tr>
        <td colspan="7" class="py-6">
          <div class="flex flex-col gap-3">
            <div class="skeleton-loader h-[22px] w-full"></div>
            <div class="skeleton-loader h-[22px] w-full opacity-80"></div>
            <div class="skeleton-loader h-[22px] w-full opacity-60"></div>
          </div>
        </td>
      </tr>
    `;

    let qSes = _sb.from('attendance_sessions').select('id, date').order('date', { ascending: false });
    if (sId) qSes = qSes.eq('section_id', sId);
    else {
        const { data: secs } = await _sb.from('sections').select('id').eq('year_id', yId);
        if (secs && secs.length > 0) qSes = qSes.in('section_id', secs.map(s => s.id));
        else qSes = qSes.in('section_id', ['00000000-0000-0000-0000-000000000000']);
    }
    if (dFrom) qSes = qSes.gte('date', dFrom);
    if (dTo) qSes = qSes.lte('date', dTo);

    const { data: sessions } = await qSes;
    if (!sessions || sessions.length === 0) {
        document.getElementById('reportTableBody').innerHTML = `<tr>
            <td colspan="7" class="py-12 text-center select-none">
              <div class="flex flex-col items-center justify-center gap-3">
                <svg class="w-16 h-16 text-accent opacity-18"><use href="#doodle-analytics"/></svg>
                <div class="text-[14.5px] font-medium text-text-primary">No sessions found for this filter.</div>
                <div class="text-[12px] text-text-secondary">Generate your first report.</div>
              </div>
            </td>
          </tr>`;
        return;
    }

    const sesIds = sessions.map(s => s.id);
    const { data: recs } = await _sb.from('attendance_records').select('*, students(roll_no, name)').in('session_id', sesIds);

    if (!recs || recs.length === 0) {
        document.getElementById('reportTableBody').innerHTML = `<tr>
            <td colspan="7" class="py-12 text-center select-none">
              <div class="flex flex-col items-center justify-center gap-3">
                <svg class="w-16 h-16 text-accent opacity-18"><use href="#doodle-analytics"/></svg>
                <div class="text-[14.5px] font-medium text-text-primary">No records found for this filter.</div>
                <div class="text-[12px] text-text-secondary">Generate your first report.</div>
              </div>
            </td>
          </tr>`;
        return;
    }

    // Update the cover card details dynamically
    const coverTitle = document.getElementById('reportCoverTitle');
    const coverPeriod = document.getElementById('reportCoverPeriod');
    const coverDate = document.getElementById('reportCoverDate');
    if (coverTitle || coverPeriod || coverDate) {
        const yearSelect = document.getElementById('reportYear');
        const sectionSelect = document.getElementById('reportSection');
        const yearText = yearSelect.options[yearSelect.selectedIndex]?.text || '';
        const sectionText = sectionSelect.selectedIndex > 0 ? sectionSelect.options[sectionSelect.selectedIndex].text : 'All Sections';
        
        if (coverTitle) {
            coverTitle.textContent = `${sectionText} Attendance Report`;
        }
        
        let periodStr = yearText;
        if (dFrom && dTo) {
            periodStr += ` (${window.formatDateDisplay(dFrom)} - ${window.formatDateDisplay(dTo)})`;
        } else if (dFrom) {
            periodStr += ` (From ${window.formatDateDisplay(dFrom)})`;
        } else if (dTo) {
            periodStr += ` (Until ${window.formatDateDisplay(dTo)})`;
        } else {
            periodStr += ` (Full Academic Term)`;
        }
        if (coverPeriod) coverPeriod.textContent = periodStr;
        
        if (coverDate) {
            const today = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            coverDate.textContent = `Generated on ${today.toLocaleDateString('en-US', options)}`;
        }
    }

    let studentStats = {};
    let pStats = { p1: 0, p2: 0, p3: 0, p4: 0, p5: 0, p6: 0, p7: 0, t: 0 };

    recs.forEach(r => {
        if (!studentStats[r.student_id]) {
            studentStats[r.student_id] = {
                roll: r.students?.roll_no || '',
                name: r.students?.name || '',
                sesCount: 0,
                pCount: 0
            };
        }
        studentStats[r.student_id].sesCount += 1;
        studentStats[r.student_id].pCount += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;

        pStats.t += 1;
        if (r.p1) pStats.p1++;
        if (r.p2) pStats.p2++;
        if (r.p3) pStats.p3++;
        if (r.p4) pStats.p4++;
        if (r.p5) pStats.p5++;
        if (r.p6) pStats.p6++;
        if (r.p7) pStats.p7++;
    });

    let tableData = [];
    let sumPct = 0;
    let maxPct = -1, minPct = 101;
    const numStudents = Object.keys(studentStats).length;

    for (const k in studentStats) {
        const s = studentStats[k];
        const maxP = s.sesCount * 7;
        const pct = (s.pCount / maxP) * 100;
        sumPct += pct;
        if (pct > maxPct) maxPct = pct;
        if (pct < minPct) minPct = pct;

        let statLabel = "OK", statCls = "badge-green";
        if (pct < 65) { statLabel = "CRITICAL"; statCls = "badge-red"; }
        else if (pct < 75) { statLabel = "AT RISK"; statCls = "badge-yellow"; }

        tableData.push({
            roll: s.roll, name: s.name, classes: s.sesCount, pres: s.pCount, abs: maxP - s.pCount, pct, statLabel, statCls
        });
    }

    const repType = state._selectedReportType || 'section';
    if (repType === 'student' && stdSearch) {
        tableData = tableData.filter(r => r.name.toLowerCase().includes(stdSearch) || r.roll.toLowerCase().includes(stdSearch));
    } else if (repType === 'low') {
        tableData = tableData.filter(r => r.pct < 75);
    }

    tableData.sort((a, b) => a.pct - b.pct);

    let totalSessionsForSection = sessions.length;
    const filteredCount = tableData.length;
    let filteredAvg = 0;
    let filteredMax = 0;
    let filteredMin = 100;
    if (filteredCount > 0) {
        let fSum = 0;
        tableData.forEach(r => {
            fSum += r.pct;
            if (r.pct > filteredMax) filteredMax = r.pct;
            if (r.pct < filteredMin) filteredMin = r.pct;
        });
        filteredAvg = fSum / filteredCount;
    } else {
        filteredMin = 0;
    }

    document.getElementById('reportStats').innerHTML = `
     <div class="r-stat flex justify-between items-center bg-cream-elevated p-3 rounded-lg border border-cream-border"><span class="text-text-secondary uppercase text-[12px] font-bold">Total Classes Processed</span><span class="font-mono text-text-primary">${totalSessionsForSection}</span></div>
     <div class="r-stat flex justify-between items-center bg-cream-elevated p-3 rounded-lg border border-cream-border"><span class="text-text-secondary uppercase text-[12px] font-bold">Report Average</span><span class="font-mono text-text-primary badge badge-yellow !bg-transparent !px-2">${filteredAvg.toFixed(1)}%</span></div>
     <div class="r-stat flex justify-between items-center bg-cream-elevated p-3 rounded-lg border border-cream-border"><span class="text-text-secondary uppercase text-[12px] font-bold">Best in Report</span><span class="font-mono text-text-primary badge badge-green !bg-transparent !px-2">${filteredMax.toFixed(1)}%</span></div>
     <div class="r-stat flex justify-between items-center bg-cream-elevated p-3 rounded-lg border border-cream-border"><span class="text-text-secondary uppercase text-[12px] font-bold">Worst in Report</span><span class="font-mono text-text-primary badge badge-red !bg-transparent !px-2">${filteredMin.toFixed(1)}%</span></div>
  `;

    let chartHtml = '';
    for (let i = 1; i <= 7; i++) {
        let v = pStats['p' + i];
        let w = pStats.t > 0 ? (v / pStats.t) * 100 : 0;
        chartHtml += `
      <div class="period-bar-row">
        <div class="period-bar-label">P${i}</div>
        <div class="period-bar-track">
           <div class="period-bar-fill" style="width: 0%"></div>
           <div class="period-bar-pct">${w.toFixed(1)}%</div>
        </div>
      </div>
     `;
    }
    document.getElementById('periodChart').innerHTML = chartHtml;
    setTimeout(() => {
        for (let i = 1; i <= 7; i++) {
            let v = pStats['p' + i];
            let w = pStats.t > 0 ? (v / pStats.t) * 100 : 0;
            const tracks = document.querySelectorAll('.period-bar-fill');
            if (tracks[i - 1]) tracks[i - 1].style.width = `${w}%`;
        }
    }, 100);

    state._lastReportData = tableData;
    let thtml = '';
    if (tableData.length === 0) {
        thtml = `<tr><td colspan="7" class="empty-state-message text-center text-text-muted py-8">No student records found matching the report filters.</td></tr>`;
    } else {
        tableData.forEach(r => {
            let rowClass = r.pct < 75 ? 'bg-danger-bg/10' : '';
            const safeRoll = escapeHtml(r.roll);
            const safeName = escapeHtml(r.name);
            const safeClasses = escapeHtml(r.classes);
            const safePres = escapeHtml(r.pres);
            const safeAbs = escapeHtml(r.abs);
            const safeStatLabel = escapeHtml(r.statLabel);
            const safeStatCls = escapeHtml(r.statCls);

            thtml += `<tr class="${rowClass}">
           <td><span class="roll-badge">${safeRoll}</span></td>
           <td>${safeName}</td>
           <td>${safeClasses}</td>
           <td>${safePres}</td>
           <td>${safeAbs}</td>
           <td><span class="badge ${r.pct >= 75 ? 'badge-green' : (r.pct >= 65 ? 'badge-yellow' : 'badge-red')}">${r.pct.toFixed(1)}%</span></td>
           <td><span class="badge ${safeStatCls}">${safeStatLabel}</span></td>
         </tr>`;
        });
    }
    document.getElementById('reportTableBody').innerHTML = thtml;
}

// Bind to window
window.selectReportType = selectReportType;
window.generateReport = generateReport;
