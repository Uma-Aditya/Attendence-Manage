import { state } from '../state.js';
import { showToast } from '../utils/toast.js';
import { confirmAction } from '../utils/confirm.js';
import { escapeHtml } from '../utils/sanitize.js';

export async function loadYears() {
    const _sb = window._sb;
    if (!_sb) return;
    const { data, error } = await _sb.from('years').select('*').order('label');
    if (error) return showToast(error.message, 'error');
    state.allYears = data || [];
    renderYearTags();
    renderSectionsList();
    populateAllYearDropdowns();
}

export function renderYearTags() {
    const list = document.getElementById('yearList');
    if (!list) return;
    if (state.allYears.length === 0) {
        list.innerHTML = `<p class="empty-state-small text-[12px] py-3 text-text3">No years added yet</p>`;
        return;
    }
    let h = '';
    state.allYears.forEach(y => {
        const safeLabel = escapeHtml(y.label);
        const safeId = escapeHtml(y.id);
        h += `<span class="tag">${safeLabel} <span class="tag-remove" onclick="window.confirmAction('Delete Year?', 'Are you sure you want to delete this year? This removes all sections and records.', () => window.deleteYear('${safeId}'))">×</span></span>`;
    });
    list.innerHTML = h;
}

export async function renderSectionsList() {
    const _sb = window._sb;
    if (!_sb) return;
    const list = document.getElementById('sectionsList');
    if (!list) return;
    if (state.allYears.length === 0) {
        list.innerHTML = `<p class="empty-state-message text-[12px] py-3">No years added yet.</p>`;
        return;
    }

    const { data: allSections, error: secErr } = await _sb.from('sections').select('*').order('label');
    if (secErr) return showToast(secErr.message, "error");

    const sectionsByYear = {};
    if (allSections) {
        allSections.forEach(s => {
            if (!sectionsByYear[s.year_id]) sectionsByYear[s.year_id] = [];
            sectionsByYear[s.year_id].push(s);
        });
    }

    let h = '';
    for (const y of state.allYears) {
        const sections = sectionsByYear[y.id] || [];
        const safeYearLabel = escapeHtml(y.label);
        h += `<div class="section-group">
            <span class="section-group-title">${safeYearLabel}</span>
            <div class="section-tags">`;
        if (sections.length > 0) {
            sections.forEach(s => {
                const safeSecLabel = escapeHtml(s.label);
                const safeSecId = escapeHtml(s.id);
                h += `<span class="tag">${safeSecLabel} <span class="tag-remove" onclick="window.confirmAction('Delete Section?', 'Delete ${safeSecLabel}? This removes all data.', () => window.deleteSection('${safeSecId}'))">×</span></span>`;
            });
        } else {
            h += `<span class="text-[12px] text-text3">No sections</span>`;
        }
        h += `</div></div>`;
    }
    list.innerHTML = h;
}

export function populateAllYearDropdowns() {
    const selects = ['markYear', 'quickYear', 'viewYear', 'filterStudentYear', 'sectionYear', 'reportYear'];
    selects.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            const opts = el.options;
            const first = opts.length > 0 ? opts[0].text : '— Select Year —';
            let html = `<option value="">${first}</option>`;
            state.allYears.forEach(y => {
                html += `<option value="${y.id}">${y.label}</option>`;
            });
            el.innerHTML = html;
        }
    });
}

export async function addYear() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    const el = document.getElementById('newYear');
    if (!el) return;
    const label = el.value.trim();
    if (!label) return showToast("Enter a year label", "error");
    const { error } = await _sb.from('years').insert({ label }).select();
    if (error) return showToast(error.message, "error");
    el.value = '';
    showToast("Year added", "success");
    loadYears();
    if (typeof window.loadDashboard === 'function') {
        window.loadDashboard();
    }
}

export async function deleteYear(id) {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    const { error } = await _sb.from('years').delete().eq('id', id);
    if (error) return showToast(error.message, "error");
    showToast("Year deleted", "success");
    loadYears();
    if (typeof window.loadDashboard === 'function') {
        window.loadDashboard();
    }
}

export async function addSection() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    const yEl = document.getElementById('sectionYear');
    const sEl = document.getElementById('newSection');
    if (!yEl || !sEl) return;
    const year_id = yEl.value;
    const label = sEl.value.trim();
    if (!year_id || !label) return showToast("Select year and enter section label", "error");
    const { error } = await _sb.from('sections').insert({ year_id, label }).select();
    if (error) return showToast(error.message, "error");
    sEl.value = '';
    showToast("Section added", "success");
    renderSectionsList();
    populateSectionDropdowns(year_id, 'markSection');
    populateSectionDropdowns(year_id, 'quickSection');
    if (typeof window.loadDashboard === 'function') {
        window.loadDashboard();
    }
}

export async function deleteSection(id) {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    const { error } = await _sb.from('sections').delete().eq('id', id);
    if (error) return showToast(error.message, "error");
    showToast("Section deleted", "success");
    renderSectionsList();
    if (typeof window.loadDashboard === 'function') {
        window.loadDashboard();
    }
}

export async function populateSectionDropdowns(yearId, selectId, includeAll = false) {
    const _sb = window._sb;
    if (!_sb) return;
    const el = document.getElementById(selectId);
    if (!el) return;
    let defOp = includeAll ? '— All Sections —' : '— Select Section —';
    if (!yearId) {
        el.innerHTML = `<option value="">${defOp}</option>`;
        return;
    }
    const { data } = await _sb.from('sections').select('*').eq('year_id', yearId).order('label');
    let html = `<option value="">${defOp}</option>`;
    if (data) data.forEach(s => html += `<option value="${s.id}">${s.label}</option>`);
    el.innerHTML = html;
}

export function onMarkYearChange() {
    const yId = document.getElementById('markYear').value;
    populateSectionDropdowns(yId, 'markSection');
    const stepMark = document.getElementById('stepMarkAttendance');
    if (stepMark) stepMark.classList.add('hidden');
}

export function loadViewSections() {
    const yId = document.getElementById('viewYear').value;
    populateSectionDropdowns(yId, 'viewSection', true);
}

export function loadReportSections() {
    const yId = document.getElementById('reportYear').value;
    populateSectionDropdowns(yId, 'reportSection', true);
}

export function quickGoMark() {
    const yId = document.getElementById('quickYear').value;
    const sId = document.getElementById('quickSection').value;
    if (yId && sId) {
        document.getElementById('markYear').value = yId;
        onMarkYearChange();
        setTimeout(() => {
            document.getElementById('markSection').value = sId;
            if (typeof window.showPage === 'function') {
                window.showPage('mark-attendance');
            }
            if (typeof window.loadStudentsForMarking === 'function') {
                window.loadStudentsForMarking();
            }
        }, 500);
    } else {
        showToast("Please select a year and section", "info");
    }
}

export async function clearAttendanceOnly() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    confirmAction(
        'Clear Attendance Records?', 
        'Are you sure you want to clear ALL attendance records? This will delete all history but keep your student rosters, years, and sections.', 
        async () => {
            showToast("Clearing attendance records...", "info");
            try {
                const { error } = await _sb.from('attendance_sessions').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                if (error) throw error;

                showToast("Attendance history cleared successfully", "success");
                if (typeof window.loadDashboard === 'function') {
                    window.loadDashboard();
                }
                const activePage = document.querySelector('.nav-link.active')?.dataset.page;
                if (activePage === 'view-attendance' && typeof window.loadAttendanceRecords === 'function') {
                    window.loadAttendanceRecords();
                }
                if (activePage === 'reports') {
                    const repContent = document.getElementById('reportContent');
                    if (repContent) repContent.style.display = 'none';
                }
            } catch (e) {
                showToast(e.message, "error");
            }
        }
    );
}

export async function clearAllData() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    confirmAction(
        'Reset Entire Database?', 
        'Are you sure you want to completely RESET the database? This will permanently delete ALL students, years, sections, sessions, and attendance records.', 
        async () => {
            showToast("Resetting database...", "info");
            try {
                const { error: stdErr } = await _sb.from('students').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                if (stdErr) throw stdErr;

                const { error: yrErr } = await _sb.from('years').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                if (yrErr) throw yrErr;

                showToast("System reset successfully", "success");
                loadYears();
                if (typeof window.loadStudentsTable === 'function') {
                    window.loadStudentsTable();
                }
                if (typeof window.loadDashboard === 'function') {
                    window.loadDashboard();
                }
                
                const repContent = document.getElementById('reportContent');
                if (repContent) repContent.style.display = 'none';
            } catch (e) {
                showToast(e.message, "error");
            }
        }
    );
}

// Bind to window
window.loadYears = loadYears;
window.renderYearTags = renderYearTags;
window.renderSectionsList = renderSectionsList;
window.populateAllYearDropdowns = populateAllYearDropdowns;
window.addYear = addYear;
window.deleteYear = deleteYear;
window.addSection = addSection;
window.deleteSection = deleteSection;
window.populateSectionDropdowns = populateSectionDropdowns;
window.onMarkYearChange = onMarkYearChange;
window.loadViewSections = loadViewSections;
window.loadReportSections = loadReportSections;
window.quickGoMark = quickGoMark;
window.clearAttendanceOnly = clearAttendanceOnly;
window.clearAllData = clearAllData;
