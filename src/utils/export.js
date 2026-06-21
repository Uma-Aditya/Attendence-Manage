import { state } from '../state.js';
import { showToast } from './toast.js';

export async function exportToCSV() {
    const _sb = window._sb;
    if (!state._lastFilteredRecordsForExport || state._lastFilteredRecordsForExport.length === 0) {
        return showToast("No records to export. Try filtering first.", "error");
    }
    showToast("Preparing export...", "info");

    let flat = [];
    for (const ses of state._lastFilteredRecordsForExport) {
        const { data: recs } = await _sb.from('attendance_records').select('*, students(roll_no, name)').eq('session_id', ses.id);
        if (recs) {
            recs.forEach(r => {
                let pCount = [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
                flat.push({
                    Date: ses.date,
                    Day: new Date(ses.date).toLocaleDateString('en-US', { weekday: 'short' }),
                    Year: ses.sections?.years?.label,
                    Section: ses.sections?.label,
                    Subject: ses.subject || '',
                    'Roll No': r.students?.roll_no,
                    Name: r.students?.name,
                    'Last 2 Digits': r.students?.roll_no?.slice(-2),
                    P1: r.p1 ? 'Present' : 'Absent',
                    P2: r.p2 ? 'Present' : 'Absent',
                    P3: r.p3 ? 'Present' : 'Absent',
                    P4: r.p4 ? 'Present' : 'Absent',
                    P5: r.p5 ? 'Present' : 'Absent',
                    P6: r.p6 ? 'Present' : 'Absent',
                    P7: r.p7 ? 'Present' : 'Absent',
                    'Periods Present': pCount,
                    'Periods Absent': 7 - pCount,
                    'Attendance %': ((pCount / 7) * 100).toFixed(1)
                });
            });
        }
    }

    const ws = XLSX.utils.json_to_sheet(flat);
    if (flat.length > 0) {
        ws['!cols'] = Object.keys(flat[0]).map(k => ({ wch: Math.max(k.length, 12) }));
    }
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance Records");
    XLSX.writeFile(wb, `AttendAura_Records_${new Date().toISOString().split('T')[0]}.xlsx`);
}

export function exportReportCSV() {
    if (!state._lastReportData || state._lastReportData.length === 0) {
        return showToast("Generate a report first.", "error");
    }

    const ds = state._lastReportData;
    let flat = ds.map(r => ({
        'Roll No': r.roll,
        'Full Name': r.name,
        'Total Sessions': r.classes,
        'Periods Present': r.pres,
        'Periods Absent': r.abs,
        'Attendance %': Number(r.pct.toFixed(1)),
        'Status': r.statLabel
    }));

    let tcp = 0, tap = 0, taa = 0;
    ds.forEach(r => { tcp += r.classes; tap += r.pres; taa += r.abs; });
    let ovp = ((tap / (tcp * 7)) * 100).toFixed(1);

    flat.push({
        'Roll No': 'CLASS AVERAGE',
        'Full Name': '',
        'Total Sessions': tcp,
        'Periods Present': tap,
        'Periods Absent': taa,
        'Attendance %': Number(ovp),
        'Status': ''
    });

    const ws = XLSX.utils.json_to_sheet(flat);
    ws['!cols'] = [
        { wch: 15 }, { wch: 25 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 12 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    const sLabel = document.getElementById('reportSection').options[document.getElementById('reportSection').selectedIndex]?.text || 'All';
    XLSX.writeFile(wb, `AttendAura_Report_${sLabel}_${new Date().toISOString().split('T')[0]}.xlsx`);
}

// Bind to window for compatibility with inline/legacy code
window.exportToCSV = exportToCSV;
window.exportReportCSV = exportReportCSV;
