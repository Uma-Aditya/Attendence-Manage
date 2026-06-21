// Central entry point for AttendAura Vite application
import '../supabase-config.js'; // Ensure Supabase client is initialized on window._sb
import './state.js';

// Utilities
import { showToast } from './utils/toast.js';
import { confirmAction, closeModal } from './utils/confirm.js';
import { formatDateDisplay } from './utils/date.js';
import { exportToCSV, exportReportCSV } from './utils/export.js';

// Components HTML (raw template strings)
import loginHtml from './components/login.html?raw';
import sidebarHtml from './components/sidebar.html?raw';
import topbarHtml from './components/topbar.html?raw';
import modalsHtml from './components/modals.html?raw';

// Pages HTML (raw template strings)
import dashboardHtml from './pages/dashboard.html?raw';
import markAttendanceHtml from './pages/mark-attendance.html?raw';
import viewRecordsHtml from './pages/view-records.html?raw';
import studentsHtml from './pages/students.html?raw';
import manageClassesHtml from './pages/manage-classes.html?raw';
import reportsHtml from './pages/reports.html?raw';
import calendarHtml from './pages/calendar.html?raw';
import settingsHtml from './pages/settings.html?raw';

// Page & Component JS Logic
import { initLoginListeners } from './components/login.js';
import { initSidebarListeners } from './components/sidebar.js';
import { initTopbar } from './components/topbar.js';
import { initModals } from './components/modals.js';
import { loadDashboard } from './pages/dashboard.js';
import { loadStudentsForMarking } from './pages/mark-attendance.js';
import { loadAttendanceRecords } from './pages/view-records.js';
import { handleExcelUpload, loadStudentsTable, filterStudentTable } from './pages/students.js';
import { loadYears, onMarkYearChange, loadViewSections, loadReportSections, quickGoMark } from './pages/manage-classes.js';
import { selectReportType, generateReport } from './pages/reports.js';
import { initSettings } from './pages/settings.js';
import { initKanban } from './pages/calendar.js';

const PAGE_TITLES = {
    dashboard: 'Dashboard',
    'mark-attendance': 'Mark Attendance',
    'view-attendance': 'View Records',
    students: 'Students',
    manage: 'Manage Classes',
    reports: 'Reports',
    calendar: 'Task Board',
    settings: 'Settings'
};

// Global showPage navigation function
export function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const pg = document.getElementById(`page-${pageId}`);
    if (pg) pg.classList.add('active');
    
    const lnk = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (lnk) lnk.classList.add('active');

    const pageName = PAGE_TITLES[pageId] || pageId;
    const ptitle = document.getElementById('pageTitle');
    if (ptitle) ptitle.textContent = pageName;

    // Update browser tab title dynamically
    document.title = `AttendAura | ${pageName}`;

    // Initialise Task Board each time it becomes visible
    if (pageId === 'calendar') {
        // Use requestAnimationFrame so the DOM is fully painted before we render cards
        requestAnimationFrame(() => initKanban());
    }

    if (window.innerWidth <= 900) {
        const sidebar  = document.getElementById('sidebar');
        const backdrop = document.getElementById('sidebarBackdrop');
        if (sidebar)  sidebar.classList.remove('open');
        if (backdrop) backdrop.classList.add('hidden');
    }
}
window.showPage = showPage;

// Populate sidebar admin name/email from Supabase session after login
async function populateSidebarAdminInfo() {
    const nameEl = document.getElementById('sidebarAdminName');
    const emailEl = document.getElementById('sidebarAdminEmail');
    if (!nameEl || !emailEl) return;
    const { data: { session } } = await window._sb.auth.getSession();
    const email = session?.user?.email || 'admin@attendaura.edu';
    const rawName = email.split('@')[0].replace(/[._\-]/g, ' ');
    const displayName = rawName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    nameEl.textContent = displayName || 'Administrator';
    emailEl.textContent = email;
}
window.populateSidebarAdminInfo = populateSidebarAdminInfo;

// Function to bootstrap the application and inject HTML views
function bootstrapApp() {
    // 1. Inject Components into index.html placeholders
    const loginContainer = document.getElementById('login-container');
    if (loginContainer) loginContainer.innerHTML = loginHtml;

    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) sidebarContainer.innerHTML = sidebarHtml;

    const topbarContainer = document.getElementById('topbar-container');
    if (topbarContainer) topbarContainer.innerHTML = topbarHtml;

    const modalsContainer = document.getElementById('modals-container');
    if (modalsContainer) modalsContainer.innerHTML = modalsHtml;

    // 2. Inject Page views
    const pDashboard = document.getElementById('page-dashboard');
    if (pDashboard) pDashboard.innerHTML = dashboardHtml;

    const pMarkAttendance = document.getElementById('page-mark-attendance');
    if (pMarkAttendance) pMarkAttendance.innerHTML = markAttendanceHtml;

    const pViewAttendance = document.getElementById('page-view-attendance');
    if (pViewAttendance) pViewAttendance.innerHTML = viewRecordsHtml;

    const pStudents = document.getElementById('page-students');
    if (pStudents) pStudents.innerHTML = studentsHtml;

    const pManage = document.getElementById('page-manage');
    if (pManage) pManage.innerHTML = manageClassesHtml;

    const pReports = document.getElementById('page-reports');
    if (pReports) pReports.innerHTML = reportsHtml;

    const pCalendar = document.getElementById('page-calendar');
    if (pCalendar) pCalendar.innerHTML = calendarHtml;

    const pSettings = document.getElementById('page-settings');
    if (pSettings) pSettings.innerHTML = settingsHtml;

    // 3. Initialize Component and Global Event Listeners
    initLoginListeners();
    initSidebarListeners();
    initTopbar();
    initModals();
    initSettings();

    // Additional DOM setup
    const markDate = document.getElementById('markDate');
    if (markDate) {
        markDate.value = new Date().toISOString().split('T')[0];
        markDate.max = new Date().toISOString().split('T')[0];
    }

    // Enter key on login: email field moves focus to password, password submits
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) {
        loginEmail.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const passEl = document.getElementById('loginPassword');
                if (passEl) passEl.focus();
            }
        });
    }
    const loginPassword = document.getElementById('loginPassword');
    if (loginPassword) {
        loginPassword.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const loginBtn = document.getElementById('loginBtn');
                if (loginBtn && !loginBtn.disabled) loginBtn.click();
            }
        });
    }

    const mornAbsentee = document.getElementById('morningAbsenteeInput');
    if (mornAbsentee) {
        mornAbsentee.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') window.applyMorningAbsentees();
        });
    }

    const aftAbsentee = document.getElementById('afternoonAbsenteeInput');
    if (aftAbsentee) {
        aftAbsentee.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') window.applyAfternoonAbsentees();
        });
    }

    const uploadZone = document.getElementById('uploadZone');
    if (uploadZone) {
        uploadZone.addEventListener('click', () => document.getElementById('excelFile')?.click());
    }
    const excelFile = document.getElementById('excelFile');
    if (excelFile) {
        excelFile.addEventListener('change', handleExcelUpload);
    }

    // Ripple buttons interaction
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-ripple');
        if (!btn) return;

        const circle = document.createElement('span');
        circle.classList.add('btn-ripple-span');

        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        circle.style.width = circle.style.height = `${size}px`;

        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        circle.style.left = `${x}px`;
        circle.style.top = `${y}px`;

        const existing = btn.querySelector('.btn-ripple-span');
        if (existing) existing.remove();

        btn.appendChild(circle);
        setTimeout(() => circle.remove(), 450);
    });

    // Spotlight cursor tracking
    document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.spotlight-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });

    window.addEventListener('online', () => document.getElementById('offlineBanner')?.classList.add('hidden'));
    window.addEventListener('offline', () => document.getElementById('offlineBanner')?.classList.remove('hidden'));

    // Check Login state
    if (!window._sb) return showToast("Supabase not initialized", "error");
    window._sb.auth.onAuthStateChange((event, session) => {
        if (session) {
            window.showApp();
        } else {
            window.showLogin();
        }
    });
}

// Global initApp function
window.initApp = function () {
    loadYears();
    loadDashboard();
    selectReportType('section');
    showPage('dashboard');
    // Populate admin info in sidebar after login
    populateSidebarAdminInfo();
};

// Start the app when loaded
document.addEventListener('DOMContentLoaded', bootstrapApp);
// Also run if DOMContentLoaded has already fired
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    bootstrapApp();
}
