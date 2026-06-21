import { showToast } from '../utils/toast.js';

const SETTINGS_KEY = 'attendaura_settings';

// Defaults
const DEFAULT_SETTINGS = {
    institutionName: 'AttendAura Academy',
    attendanceThreshold: 75,
    morningStart: '09:00',
    morningEnd: '13:00',
    afternoonStart: '13:30',
    afternoonEnd: '16:30',
    academicYear: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
};

export function getSettings() {
    try {
        const stored = localStorage.getItem(SETTINGS_KEY);
        return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : { ...DEFAULT_SETTINGS };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

export function getAttendanceThreshold() {
    return getSettings().attendanceThreshold;
}

function saveSettings(data) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
}

function loadSettingsIntoUI() {
    const s = getSettings();
    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };
    setVal('settingInstitutionName', s.institutionName);
    setVal('settingThreshold', s.attendanceThreshold);
    setVal('settingMorningStart', s.morningStart);
    setVal('settingMorningEnd', s.morningEnd);
    setVal('settingAfternoonStart', s.afternoonStart);
    setVal('settingAfternoonEnd', s.afternoonEnd);
    setVal('settingAcademicYear', s.academicYear);
}

function collectAndSave() {
    const getVal = (id, fallback) => {
        const el = document.getElementById(id);
        return el ? el.value.trim() || fallback : fallback;
    };
    const threshold = parseInt(document.getElementById('settingThreshold')?.value || '75', 10);

    const data = {
        institutionName: getVal('settingInstitutionName', DEFAULT_SETTINGS.institutionName),
        attendanceThreshold: isNaN(threshold) || threshold < 0 || threshold > 100 ? 75 : threshold,
        morningStart: getVal('settingMorningStart', DEFAULT_SETTINGS.morningStart),
        morningEnd: getVal('settingMorningEnd', DEFAULT_SETTINGS.morningEnd),
        afternoonStart: getVal('settingAfternoonStart', DEFAULT_SETTINGS.afternoonStart),
        afternoonEnd: getVal('settingAfternoonEnd', DEFAULT_SETTINGS.afternoonEnd),
        academicYear: getVal('settingAcademicYear', DEFAULT_SETTINGS.academicYear),
    };

    saveSettings(data);
    showToast('Configuration saved successfully ✓', 'success');
}

function resetToDefaults() {
    localStorage.removeItem(SETTINGS_KEY);
    loadSettingsIntoUI();
    showToast('Settings reset to defaults', 'info');
}

export function initSettings() {
    // Load persisted settings into form fields when the settings page is visited
    // Use a MutationObserver/retry because the page HTML may be injected after this call
    const tryBind = () => {
        const saveBtn = document.getElementById('settingsSaveBtn');
        const resetBtn = document.getElementById('settingsResetBtn');
        if (!saveBtn) return false;
        loadSettingsIntoUI();
        saveBtn.addEventListener('click', collectAndSave);
        if (resetBtn) resetBtn.addEventListener('click', resetToDefaults);
        return true;
    };

    if (!tryBind()) {
        // Retry after DOM injection completes
        const observer = new MutationObserver(() => {
            if (tryBind()) observer.disconnect();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
}

// Expose to window for inline access
window.getAttendanceThreshold = getAttendanceThreshold;
window.getSettings = getSettings;
