import { escapeHtml } from '../utils/sanitize.js';

export async function loadDashboard() {
    const _sb = window._sb;
    if (!_sb) return;
    try {
        const todayISO = new Date().toISOString().split('T')[0];

        // 1. Fetch tables in parallel
        const [
            { data: students, error: errStds },
            { data: sections, error: errSecs },
            { data: years, error: errYrs },
            { data: sessions, error: errSess },
            { data: records, error: errRecs }
        ] = await Promise.all([
            _sb.from('students').select('id, name, roll_no, section_id, year_id'),
            _sb.from('sections').select('id, label, year_id'),
            _sb.from('years').select('id, label'),
            _sb.from('attendance_sessions').select('id, section_id, date, subject, created_at'),
            _sb.from('attendance_records').select('session_id, student_id, p1, p2, p3, p4, p5, p6, p7')
        ]);

        if (errStds || errSecs || errYrs || errSess || errRecs) {
            console.error("Fetch errors:", { errStds, errSecs, errYrs, errSess, errRecs });
            return;
        }

        const stds = students || [];
        const secs = sections || [];
        const yrs = years || [];
        const sess = sessions || [];
        const recs = records || [];

        // 2. Build quick map structures
        const studentMap = {};
        stds.forEach(s => { studentMap[s.id] = s; });

        const sectionMap = {};
        secs.forEach(s => { sectionMap[s.id] = s; });

        const yearMap = {};
        yrs.forEach(y => { yearMap[y.id] = y; });

        const sessionMap = {};
        sess.forEach(s => { sessionMap[s.id] = s; });

        // Update statistics cards
        const studentCount = stds.length;
        const sectionCount = secs.length;
        const sessionsTodayCount = sess.filter(s => s.date === todayISO).length;

        const statStudents = document.getElementById('stat-students');
        if (statStudents) statStudents.textContent = studentCount;

        const statClasses = document.getElementById('stat-classes');
        if (statClasses) statClasses.textContent = sectionCount;

        const statSections = document.getElementById('stat-sections');
        if (statSections) statSections.textContent = sectionCount;

        const statSessions = document.getElementById('stat-sessions');
        if (statSessions) statSessions.textContent = sessionsTodayCount;

        // Calculate Overall campus average presence
        let avgPct = 0;
        if (recs.length > 0) {
            let tots = 0, pres = 0;
            recs.forEach(r => {
                tots += 7;
                pres += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
            });
            avgPct = (pres / tots) * 100;
            const statAvg = document.getElementById('stat-avg');
            if (statAvg) statAvg.textContent = avgPct.toFixed(1) + '%';
        } else {
            const statAvg = document.getElementById('stat-avg');
            if (statAvg) statAvg.textContent = '—';
        }

        // Recent Attendance Sessions Table (limit to 8)
        const rb = document.getElementById('recentSessionsBody');
        if (rb) {
            const sortedSessions = [...sess]
                .sort((a, b) => b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at))
                .slice(0, 8);

            if (sortedSessions.length === 0) {
                rb.innerHTML = `<tr>
                    <td colspan="7" class="py-12 text-center select-none">
                      <div class="flex flex-col items-center justify-center gap-3">
                        <div class="flex items-center gap-2 justify-center">
                          <svg class="w-12 h-12 text-accent opacity-18"><use href="#doodle-checklist"/></svg>
                          <svg class="w-12 h-10 text-accent opacity-18 rotate-[10deg]"><use href="#doodle-paper-plane"/></svg>
                        </div>
                        <div class="text-[14.5px] font-medium text-text-primary">No attendance recorded today.</div>
                        <div class="text-[12px] text-text-secondary">Let's make today count!</div>
                      </div>
                    </td>
                  </tr>`;
            } else {
                let h = '';
                sortedSessions.forEach(s => {
                    const sesRecords = recs.filter(r => r.session_id === s.id);
                    let pp = 0, aa = 0;
                    sesRecords.forEach(r => {
                        const hasAny = (r.p1 || r.p2 || r.p3 || r.p4 || r.p5 || r.p6 || r.p7);
                        if (hasAny) pp++; else aa++;
                    });
                    const sec = sectionMap[s.section_id] || {};
                    const yr = yearMap[sec.year_id] || {};
                    const safeDate = escapeHtml(window.formatDateDisplay(s.date));
                    const safeYr = escapeHtml(yr.label || '—');
                    const safeSec = escapeHtml(sec.label || '—');
                    const safeSubj = escapeHtml(s.subject || '—');
                    const safeSesId = escapeHtml(s.id);
                    h += `<tr>
                       <td>${safeDate}</td>
                       <td>${safeYr}</td>
                       <td>${safeSec}</td>
                       <td>${safeSubj}</td>
                       <td><span class="badge badge-green">${pp}</span></td>
                       <td><span class="badge badge-red">${aa}</span></td>
                       <td><button class="btn-secondary btn-small" onclick="window.showPage('view-attendance'); setTimeout(()=>window.openEditModal('${safeSesId}'), 200);">Edit →</button></td>
                     </tr>`;
                });
                rb.innerHTML = h;
            }
        }

        // Critical Attendance Dips
        const threshold = window.getAttendanceThreshold ? window.getAttendanceThreshold() : 75;
        const studentStats = {};
        recs.forEach(r => {
            if (!studentStats[r.student_id]) studentStats[r.student_id] = { total: 0, present: 0 };
            studentStats[r.student_id].total += 7;
            studentStats[r.student_id].present += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
        });

        let lowStds = [];
        stds.forEach(s => {
            const stat = studentStats[s.id];
            if (stat && stat.total > 0) {
                const pct = (stat.present / stat.total) * 100;
                if (pct < threshold) {
                    lowStds.push({ ...s, pct });
                }
            }
        });
        lowStds.sort((a, b) => a.pct - b.pct);

        const laBox = document.getElementById('lowAttendanceList');
        if (laBox) {
            if (stds.length === 0) {
                laBox.innerHTML = `<div class="p-3 text-text-secondary text-[12px] text-center">No student roster found.</div>`;
            } else if (lowStds.length === 0) {
                laBox.innerHTML = `<div class="p-3 text-green text-[13px] bg-green-dim border border-green/20 rounded-lg text-center font-medium">✓ All students above ${threshold}% — great work!</div>`;
            } else {
                let lh = '';
                lowStds.slice(0, 5).forEach(s => {
                    const safeRoll = escapeHtml(s.roll_no);
                    const safeName = escapeHtml(s.name);
                    lh += `<div class="alert-item">
               <span><span class="roll-badge mr-2">${safeRoll}</span> ${safeName}</span>
               <span class="badge badge-red text-[13px]">${s.pct.toFixed(1)}%</span>
            </div>`;
                });
                laBox.innerHTML = lh;
            }
        }

        // Today's Classes List (marked sessions today)
        const tBox = document.getElementById('todaysClassesList');
        if (tBox) {
            const todaySessions = sess.filter(s => s.date === todayISO);
            if (todaySessions.length === 0) {
                tBox.innerHTML = `<div class="py-8 text-center text-text-muted text-[12px] select-none">No sessions recorded today.</div>`;
            } else {
                let tHtml = '';
                todaySessions.forEach(s => {
                    const timeStr = new Date(s.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                    const sec = sectionMap[s.section_id] || {};
                    const yr = yearMap[sec.year_id] || {};
                    const safeSubj = escapeHtml(s.subject || 'General Session');
                    const safeYr = escapeHtml(yr.label || '—');
                    const safeSec = escapeHtml(sec.label || '—');
                    tHtml += `
                    <div class="intelligence-row">
                      <span class="font-mono text-[10px] text-text-secondary w-[64px] shrink-0">${timeStr}</span>
                      <div class="flex-1 min-w-0">
                        <div class="text-[11.5px] font-semibold text-text-primary truncate">${safeSubj}</div>
                        <div class="text-[9.5px] text-text-muted mt-0.5">${safeYr} · ${safeSec}</div>
                      </div>
                      <span class="badge badge-ongoing ml-2">Recorded</span>
                    </div>
                    `;
                });
                tBox.innerHTML = tHtml;
            }
        }

        // Recent Alerts Dynamic Gen
        const alertsBox = document.getElementById('recentAlertsList');
        if (alertsBox) {
            let alertHtml = '';
            
            // 1. Low attendance alert
            if (lowStds.length > 0) {
                alertHtml += `
                <div class="flex items-start gap-3 py-2.5 border-b border-cream-border">
                  <div class="w-6 h-6 rounded-full bg-danger-bg text-danger flex items-center justify-center shrink-0 border border-danger/25">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  </div>
                  <div>
                    <h4 class="text-[12px] font-medium text-text-primary leading-tight">${lowStds.length} students have attendance below ${threshold}%</h4>
                    <p class="text-[10px] text-text-secondary mt-0.5">Urgent actions required</p>
                  </div>
                </div>
                `;
            } else {
                alertHtml += `
                <div class="flex items-start gap-3 py-2.5 border-b border-cream-border">
                  <div class="w-6 h-6 rounded-full bg-success-bg text-success flex items-center justify-center shrink-0 border border-success/25">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <div>
                    <h4 class="text-[12px] font-medium text-text-primary leading-tight">All student records are healthy!</h4>
                    <p class="text-[10px] text-text-secondary mt-0.5">Above ${threshold}% threshold</p>
                  </div>
                </div>
                `;
            }

            // 2. Average attendance alert
            if (recs.length > 0) {
                const avgBadgeClass = avgPct >= threshold ? 'bg-success-bg text-success border-success/25' : 'bg-warning-bg text-warning border-warning/25';
                const avgIcon = avgPct >= threshold 
                    ? `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
                    : `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
                alertHtml += `
                <div class="flex items-start gap-3 py-2.5 border-b border-cream-border">
                  <div class="w-6 h-6 rounded-full ${avgBadgeClass} flex items-center justify-center shrink-0 border">
                    ${avgIcon}
                  </div>
                  <div>
                    <h4 class="text-[12px] font-medium text-text-primary leading-tight">Campus average is ${avgPct.toFixed(1)}%</h4>
                    <p class="text-[10px] text-text-secondary mt-0.5">Calculated overall presence rate</p>
                  </div>
                </div>
                `;
            }

            // 3. Registered counts alert
            alertHtml += `
            <div class="flex items-start gap-3 py-2.5">
              <div class="w-6 h-6 rounded-full bg-accent-subtle text-accent flex items-center justify-center shrink-0 border border-accent/25">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <h4 class="text-[12px] font-medium text-text-primary text-xs leading-tight">${studentCount} students in ${sectionCount} sections</h4>
                <p class="text-[10px] text-text-secondary mt-0.5">Academic roster active</p>
              </div>
            </div>
            `;
            alertsBox.innerHTML = alertHtml;
        }

        // 5. Weekly Line Chart Mon-Sun
        const today = new Date();
        const currentDay = today.getDay();
        const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
        const thisMon = new Date(today);
        thisMon.setDate(today.getDate() + mondayOffset);
        thisMon.setHours(0,0,0,0);

        const lastMon = new Date(thisMon);
        lastMon.setDate(thisMon.getDate() - 7);

        const thisMonISO = thisMon.toISOString().split('T')[0];
        const lastMonISO = lastMon.toISOString().split('T')[0];
        const nextMon = new Date(thisMon);
        nextMon.setDate(thisMon.getDate() + 7);
        const nextMonISO = nextMon.toISOString().split('T')[0];

        const chartGroup = document.getElementById('chartDataGroup');
        if (chartGroup) {
            let thisWeekDays = Array(7).fill(null);
            let lastWeekDays = Array(7).fill(null);

            const weekSessions = sess.filter(s => s.date >= lastMonISO && s.date < nextMonISO);
            
            weekSessions.forEach(s => {
                const d = new Date(s.date + 'T00:00:00');
                const dayOfWeek = d.getDay();
                const index = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
                const isThisWeek = s.date >= thisMonISO;

                const targetArray = isThisWeek ? thisWeekDays : lastWeekDays;
                if (!targetArray[index]) targetArray[index] = { total: 0, present: 0 };

                const sRecs = recs.filter(r => r.session_id === s.id);
                sRecs.forEach(r => {
                    targetArray[index].total += 7;
                    targetArray[index].present += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
                });
            });

            const hasAnyDataThisWeek = thisWeekDays.some(d => d && d.total > 0);
            const hasAnyDataLastWeek = lastWeekDays.some(d => d && d.total > 0);

            const getPathPoints = (daysArray, defaultPct = 0) => {
                return daysArray.map((day, i) => {
                    const pct = day && day.total > 0 ? (day.present / day.total) * 100 : defaultPct;
                    const x = 50 + i * 60;
                    const y = 150 - (pct / 100) * 140;
                    return { x, y, pct, hasData: !!(day && day.total > 0) };
                });
            };

            const thisPoints = getPathPoints(thisWeekDays, hasAnyDataThisWeek ? 0 : 0);
            const lastPoints = getPathPoints(lastWeekDays, hasAnyDataLastWeek ? 0 : 0);

            const lastPathD = 'M ' + lastPoints.map(p => `${p.x} ${p.y}`).join(' L ');
            const thisPathD = 'M ' + thisPoints.map(p => `${p.x} ${p.y}`).join(' L ');

            let groupHtml = '';

            // Draw Last Week path
            groupHtml += `<!-- Last Week (Gold Dashed Line) -->
            <path d="${lastPathD}" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4,4" stroke-linecap="round" stroke-linejoin="round"/>`;
            lastPoints.forEach(p => {
                if (p.hasData) {
                    groupHtml += `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="var(--cream-elevated)" stroke="var(--accent)" stroke-width="1.8" />`;
                }
            });

            // Draw This Week path
            groupHtml += `<!-- This Week (Forest Green Solid Line) -->
            <path d="${thisPathD}" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`;
            thisPoints.forEach(p => {
                if (p.hasData) {
                    groupHtml += `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="var(--success)" stroke="var(--cream-elevated)" stroke-width="1.5" />`;
                }
            });

            // Overlay message when database has no records for both weeks
            if (!hasAnyDataThisWeek && !hasAnyDataLastWeek) {
                groupHtml += `
                  <rect x="45" y="10" width="400" height="140" fill="rgba(242, 237, 228, 0.65)" rx="4"/>
                  <text x="245" y="85" text-anchor="middle" fill="var(--text-secondary)" font-size="12.5px" font-weight="600">No Attendance Records This Week</text>
                `;
            }

            chartGroup.innerHTML = groupHtml;
        }

        // 6. Top Sections calculation
        const topList = document.getElementById('topSectionsList');
        if (topList) {
            if (secs.length > 0) {
                const secStats = {};
                secs.forEach(s => {
                    secStats[s.id] = { label: s.label, yearLabel: yearMap[s.year_id]?.label || '', total: 0, present: 0 };
                });

                recs.forEach(r => {
                    const s = sessionMap[r.session_id];
                    if (s && secStats[s.section_id]) {
                        secStats[s.section_id].total += 7;
                        secStats[s.section_id].present += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
                    }
                });

                const sortedSecs = Object.values(secStats)
                    .map(s => {
                        const pct = s.total > 0 ? (s.present / s.total) * 100 : 0;
                        return { ...s, pct };
                    })
                    .sort((a, b) => b.pct - a.pct)
                    .slice(0, 5);

                let secHtml = '';
                sortedSecs.forEach(s => {
                    const colorClass = s.pct >= threshold ? 'bg-sidebar-bg' : (s.pct >= threshold - 10 ? 'bg-success' : 'bg-warning');
                    const safeLabel = escapeHtml(s.label);
                    const safeYearLabel = escapeHtml(s.yearLabel);
                    secHtml += `
                    <div class="flex items-center justify-between text-[11.5px] font-medium">
                      <span class="w-[60px] text-text-primary truncate" title="${safeYearLabel} ${safeLabel}">${safeLabel}</span>
                      <div class="flex-1 mx-3 h-1.5 rounded bg-cream-border/40 overflow-hidden">
                        <div class="h-full rounded ${colorClass}" style="width: ${s.pct || 0}%;"></div>
                      </div>
                      <span class="w-[35px] text-right text-text-primary font-mono">${s.pct.toFixed(0)}%</span>
                    </div>
                    `;
                });
                topList.innerHTML = secHtml || `<div class="py-8 text-center text-text-muted text-[12px]">No attendance data.</div>`;
            } else {
                topList.innerHTML = `<div class="py-8 text-center text-text-muted text-[12px]">No sections added yet.</div>`;
            }
        }

        // 7. Average by Year calculation
        const yContainer = document.getElementById('averageByYearContainer');
        if (yContainer) {
            if (yrs.length > 0) {
                const yrStats = {};
                yrs.forEach(y => {
                    yrStats[y.id] = { label: y.label, total: 0, present: 0 };
                });

                recs.forEach(r => {
                    const std = studentMap[r.student_id];
                    if (std && yrStats[std.year_id]) {
                        yrStats[std.year_id].total += 7;
                        yrStats[std.year_id].present += [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6, r.p7].filter(Boolean).length;
                    }
                });

                const finalYears = Object.values(yrStats).map(y => {
                    const pct = y.total > 0 ? (y.present / y.total) * 100 : 0;
                    return { ...y, pct };
                });

                const colors = ['#1E3A2F', '#2E6B42', '#D9AE5C', '#C75C3D', '#8A8070', '#8A6A2E'];
                const N = finalYears.length;
                const circumference = 314.16;
                const segmentLength = circumference / N;
                const gap = N > 1 ? 4 : 0;

                let segmentsHtml = '';
                let legendHtml = '';

                finalYears.forEach((y, idx) => {
                    const strokeColor = colors[idx % colors.length];
                    const offset = -idx * segmentLength;
                    const dashArray = `${segmentLength - gap} ${circumference}`;

                    segmentsHtml += `
                    <circle cx="80" cy="80" r="50" fill="none" stroke="${strokeColor}" stroke-width="15" 
                      stroke-dasharray="${dashArray}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
                    `;

                    const safeLabel = escapeHtml(y.label);
                    legendHtml += `
                    <div class="flex items-center gap-1.5 w-full">
                      <span class="w-2 h-2 rounded-full inline-block" style="background-color: ${strokeColor}"></span>
                      <span class="text-text-secondary text-[11px] truncate max-w-[80px]" title="${safeLabel}">${safeLabel}</span>
                      <span class="font-mono text-[11px] ml-auto">${y.pct.toFixed(1)}%</span>
                    </div>
                    `;
                });

                let overallAvgPct = 0;
                let overallTotal = 0;
                let overallPresent = 0;
                finalYears.forEach(y => {
                    overallTotal += y.total;
                    overallPresent += y.present;
                });
                overallAvgPct = overallTotal > 0 ? (overallPresent / overallTotal) * 100 : 0;
                const overallAvgStr = overallTotal > 0 ? `${overallAvgPct.toFixed(1)}%` : '—';

                yContainer.innerHTML = `
                  <!-- Donut Chart -->
                  <div class="relative w-[110px] h-[110px] shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 160 160" class="w-full h-full">
                      <g transform="rotate(-90 80 80)">
                        ${segmentsHtml}
                      </g>
                    </svg>
                    
                    <!-- Inside Text -->
                    <div class="absolute text-center flex flex-col justify-center">
                      <span class="font-mono-stats text-[16px] font-bold text-text-primary leading-none">${overallAvgStr}</span>
                      <span class="text-[8.5px] text-text-secondary mt-0.5 leading-none">Overall Avg</span>
                    </div>
                  </div>
                  
                  <!-- Legend -->
                  <div class="flex flex-col gap-1.5 text-[11px] font-medium text-text-primary shrink-0 w-[110px] overflow-y-auto max-h-[120px] pr-1">
                    ${legendHtml}
                  </div>
                `;
            } else {
                yContainer.innerHTML = `<div class="py-8 text-center text-text-muted text-[12px] w-full">No year data.</div>`;
            }
        }

    } catch (e) {
        console.error("loadDashboard error: ", e);
    }
}

window.loadDashboard = loadDashboard;
