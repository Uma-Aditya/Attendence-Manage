import { state } from '../state.js';
import { showToast } from '../utils/toast.js';
import { escapeHtml } from '../utils/sanitize.js';

export async function loadStudentsForMarking() {
    const _sb = window._sb;
    if (!_sb) return;
    const yId = document.getElementById('markYear').value;
    const sId = document.getElementById('markSection').value;
    const dt = document.getElementById('markDate').value;
    const subj = document.getElementById('markSubject').value.trim();

    if (!yId || !sId || !dt) return showToast("Please select year, section, and date", "error");

    const yLabel = document.getElementById('markYear').options[document.getElementById('markYear').selectedIndex].text;
    const sLabel = document.getElementById('markSection').options[document.getElementById('markSection').selectedIndex].text;
    state.currentSessionMeta = { yId, sId, dt, subj, yLabel, sLabel };

    const { data: stds, error } = await _sb.from('students').select('*').eq('section_id', sId).order('roll_no');
    if (error) return showToast(error.message, 'error');
    if (!stds || stds.length === 0) return showToast('No students in this class. Import students first.', 'error');

    state.currentStudents = stds;

    let q = _sb.from('attendance_sessions').select('id').eq('section_id', sId).eq('date', dt);
    if (subj) q = q.eq('subject', subj); else q = q.is('subject', null);

    const { data: exSes } = await q.maybeSingle();
    state.currentAttendance = {};

    if (exSes) {
        state.existingSessionId = exSes.id;
        const { data: exRecs } = await _sb.from('attendance_records').select('*').eq('session_id', exSes.id);
        if (exRecs) {
            exRecs.forEach(r => {
                state.currentAttendance[r.student_id] = { p1: r.p1, p2: r.p2, p3: r.p3, p4: r.p4, p5: r.p5, p6: r.p6, p7: r.p7 };
            });
        }
    } else {
        state.existingSessionId = null;
    }

    stds.forEach(s => {
        if (!state.currentAttendance[s.id]) {
            state.currentAttendance[s.id] = { p1: true, p2: true, p3: true, p4: true, p5: true, p6: true, p7: true };
        }
    });

    document.getElementById('markClassLabel').textContent = `${yLabel} | ${sLabel}`;
    document.getElementById('markDateLabel').textContent = window.formatDateDisplay ? window.formatDateDisplay(dt) + (subj ? ` • ${subj}` : '') : dt + (subj ? ` • ${subj}` : '');
    document.getElementById('stepMarkAttendance').classList.remove('hidden');

    renderAttendanceTable();
    document.getElementById('stepMarkAttendance').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function renderAttendanceTable() {
    document.getElementById('studentCountBadge').textContent = `${state.currentStudents.length} students`;
    
    const mornBody = document.getElementById('morningAttendanceBody');
    const aftBody = document.getElementById('afternoonAttendanceBody');
    
    let mornHtml = '';
    let aftHtml = '';

    state.currentStudents.forEach(s => {
        const att = state.currentAttendance[s.id];
        const safeName = escapeHtml(s.name);
        const safeRollSuffix = escapeHtml(s.roll_suffix);
        const safeId = escapeHtml(s.id);

        // Morning row construction
        mornHtml += `<tr data-student-id="${safeId}" data-roll-suffix="${safeRollSuffix}">
            <td class="w-[80px]"><span class="roll-badge" id="morn_badge_${safeId}">${safeRollSuffix}</span></td>
            <td class="whitespace-nowrap font-medium max-w-[150px] overflow-hidden text-ellipsis text-text-primary" title="${safeName}">${safeName}</td>`;
        
        for (let i = 1; i <= 4; i++) {
            const isChecked = att['p' + i];
            const char = isChecked ? '✓' : '✗';
            const btnClass = isChecked
              ? 'w-8 h-8 rounded border border-success text-success bg-white hover:bg-success-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all'
              : 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';

            mornHtml += `<td class="text-center w-[50px]">
              <div class="inline-block">
                <button id="morn_p${i}_${safeId}" class="${btnClass}" onclick="window.togglePeriodCell('${safeId}', ${i})">${char}</button>
              </div>
            </td>`;
        }
        mornHtml += `</tr>`;

        // Afternoon row construction
        aftHtml += `<tr data-student-id="${safeId}" data-roll-suffix="${safeRollSuffix}">
            <td class="w-[80px]"><span class="roll-badge" id="aft_badge_${safeId}">${safeRollSuffix}</span></td>
            <td class="whitespace-nowrap font-medium max-w-[150px] overflow-hidden text-ellipsis text-text-primary" title="${safeName}">${safeName}</td>`;
        
        for (let i = 5; i <= 7; i++) {
            const isChecked = att['p' + i];
            const char = isChecked ? '✓' : '✗';
            const btnClass = isChecked
              ? 'w-8 h-8 rounded border border-success text-success bg-white hover:bg-success-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all'
              : 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';

            aftHtml += `<td class="text-center w-[50px]">
              <div class="inline-block">
                <button id="aft_p${i}_${safeId}" class="${btnClass}" onclick="window.togglePeriodCell('${safeId}', ${i})">${char}</button>
              </div>
            </td>`;
        }
        aftHtml += `</tr>`;
    });

    mornBody.innerHTML = mornHtml;
    aftBody.innerHTML = aftHtml;
}

export function togglePeriodCell(sId, periodNum) {
    if (state.currentAttendance[sId]) {
        state.currentAttendance[sId]['p' + periodNum] = !state.currentAttendance[sId]['p' + periodNum];
        const isChecked = state.currentAttendance[sId]['p' + periodNum];
        const char = isChecked ? '✓' : '✗';
        const btnId = periodNum <= 4 ? `morn_p${periodNum}_${sId}` : `aft_p${periodNum}_${sId}`;
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.textContent = char;
            if (isChecked) {
                btn.className = 'w-8 h-8 rounded border border-success text-success bg-white hover:bg-success-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
            } else {
                btn.className = 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
            }
        }
    }
}

export function applyMorningAbsentees() {
    const inp = document.getElementById('morningAbsenteeInput').value;
    if (!inp.trim()) return;
    const parts = inp.split(/[\s,]+/).map(s => s.trim()).filter(s => s);
    let matchedIds = [];

    parts.forEach(p => {
        const padP = p.padStart(2, '0');
        const stds = state.currentStudents.filter(s => s.roll_suffix === padP);
        stds.forEach(s => matchedIds.push(s.id));
    });

    matchedIds.forEach(id => {
        for (let i = 1; i <= 4; i++) {
            state.currentAttendance[id]['p' + i] = false;
            const btn = document.getElementById(`morn_p${i}_${id}`);
            if (btn) {
                btn.textContent = '✗';
                btn.className = 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
            }
        }
        document.getElementById(`morn_badge_${id}`)?.classList.add('highlighted');
    });

    showToast(`Marked ${matchedIds.length} students absent for Morning Session`, "success");
}

export function applyAfternoonAbsentees() {
    const inp = document.getElementById('afternoonAbsenteeInput').value;
    if (!inp.trim()) return;
    const parts = inp.split(/[\s,]+/).map(s => s.trim()).filter(s => s);
    let matchedIds = [];

    parts.forEach(p => {
        const padP = p.padStart(2, '0');
        const stds = state.currentStudents.filter(s => s.roll_suffix === padP);
        stds.forEach(s => matchedIds.push(s.id));
    });

    matchedIds.forEach(id => {
        for (let i = 5; i <= 7; i++) {
            state.currentAttendance[id]['p' + i] = false;
            const btn = document.getElementById(`aft_p${i}_${id}`);
            if (btn) {
                btn.textContent = '✗';
                btn.className = 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
            }
        }
        document.getElementById(`aft_badge_${id}`)?.classList.add('highlighted');
    });

    showToast(`Marked ${matchedIds.length} students absent for Afternoon Session`, "success");
}

export function clearAllAbsentees() {
    const mInput = document.getElementById('morningAbsenteeInput');
    const aInput = document.getElementById('afternoonAbsenteeInput');
    if (mInput) mInput.value = '';
    if (aInput) aInput.value = '';

    state.currentStudents.forEach(s => {
        state.currentAttendance[s.id] = { p1: true, p2: true, p3: true, p4: true, p5: true, p6: true, p7: true };
        document.getElementById(`morn_badge_${s.id}`)?.classList.remove('highlighted');
        document.getElementById(`aft_badge_${s.id}`)?.classList.remove('highlighted');
    });

    renderAttendanceTable();
    showToast("Reset all records to Present", "success");
}

export function toggleAllMorningPeriod(pNum) {
    let allChecked = true;
    state.currentStudents.forEach(s => {
        if (!state.currentAttendance[s.id]['p' + pNum]) {
            allChecked = false;
        }
    });
    const newState = !allChecked;
    state.currentStudents.forEach(s => {
        state.currentAttendance[s.id]['p' + pNum] = newState;
        const btn = document.getElementById(`morn_p${pNum}_${s.id}`);
        if (btn) {
            btn.textContent = newState ? '✓' : '✗';
            btn.className = newState
              ? 'w-8 h-8 rounded border border-success text-success bg-white hover:bg-success-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all'
              : 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
        }
    });
}

export function toggleAllAfternoonPeriod(pNum) {
    let allChecked = true;
    state.currentStudents.forEach(s => {
        if (!state.currentAttendance[s.id]['p' + pNum]) {
            allChecked = false;
        }
    });
    const newState = !allChecked;
    state.currentStudents.forEach(s => {
        state.currentAttendance[s.id]['p' + pNum] = newState;
        const btn = document.getElementById(`aft_p${pNum}_${s.id}`);
        if (btn) {
            btn.textContent = newState ? '✓' : '✗';
            btn.className = newState
              ? 'w-8 h-8 rounded border border-success text-success bg-white hover:bg-success-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all'
              : 'w-8 h-8 rounded border border-danger text-danger bg-white hover:bg-danger-bg/10 flex items-center justify-center font-bold text-[13px] cursor-pointer transition-all';
        }
    });
}

export async function submitAttendance() {
    const _sb = window._sb;
    if (!_sb) return;
    if (!navigator.onLine) return showToast("No internet connection", "error");
    const btn = document.getElementById('saveAttendanceBtn');
    if (!btn) return;
    btn.disabled = true;
    const prevH = btn.innerHTML;
    btn.innerHTML = `<span class="loading-spinner w-4 h-4 border-2 ml-2 inline-block"></span> Saving...`;

    try {
        const wasExistingSession = Boolean(state.existingSessionId);
        let sesId = state.existingSessionId;
        const { sId, dt, subj } = state.currentSessionMeta;
        
        const { data: { session } } = await _sb.auth.getSession();
        let adminId = session?.user?.id || null;

        // Verify if the admin profile exists in public.admin_profiles to prevent foreign key violations
        if (adminId) {
            const { data: prof, error: profErr } = await _sb.from('admin_profiles').select('id').eq('id', adminId).maybeSingle();
            if (profErr || !prof) {
                adminId = null;
            }
        }

        if (!sesId) {
            const { data: sData, error: sErr } = await _sb.from('attendance_sessions').insert(
                { section_id: sId, date: dt, subject: subj || null }
            ).select();
            if (sErr) throw sErr;
            sesId = sData[0].id;
            state.existingSessionId = sesId;
        }

        const records = state.currentStudents.map(s => {
            const a = state.currentAttendance[s.id];
            const recordPayload = { 
                session_id: sesId, 
                student_id: s.id, 
                p1: a.p1, p2: a.p2, p3: a.p3, p4: a.p4, p5: a.p5, p6: a.p6, p7: a.p7 
            };
            if (wasExistingSession) {
                recordPayload.last_edited_by = adminId;
                recordPayload.last_edited_at = new Date().toISOString();
            } else {
                recordPayload.marked_by = adminId;
                recordPayload.marked_at = new Date().toISOString();
            }
            return recordPayload;
        });

        const chunks = [];
        for (let i = 0; i < records.length; i += 100) chunks.push(records.slice(i, i + 100));
        for (const c of chunks) {
            const { error } = await _sb.from('attendance_records').upsert(c, { onConflict: 'session_id,student_id' });
            if (error) throw error;
        }

        showToast("Attendance saved successfully", "success");
        const mInput = document.getElementById('morningAbsenteeInput');
        const aInput = document.getElementById('afternoonAbsenteeInput');
        if (mInput) mInput.value = '';
        if (aInput) aInput.value = '';
        if (typeof window.loadDashboard === 'function') {
            window.loadDashboard();
        }
    } catch (e) {
        showToast(e.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = prevH;
    }
}

// Bind to window
window.loadStudentsForMarking = loadStudentsForMarking;
window.renderAttendanceTable = renderAttendanceTable;
window.togglePeriodCell = togglePeriodCell;
window.applyMorningAbsentees = applyMorningAbsentees;
window.applyAfternoonAbsentees = applyAfternoonAbsentees;
window.clearAllAbsentees = clearAllAbsentees;
window.toggleAllMorningPeriod = toggleAllMorningPeriod;
window.toggleAllAfternoonPeriod = toggleAllAfternoonPeriod;
window.submitAttendance = submitAttendance;
