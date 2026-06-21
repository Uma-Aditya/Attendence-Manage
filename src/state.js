// Core Application State variables
export const state = {
    allYears: [],
    pendingImportData: [],
    currentStudentId: null,
    currentStudents: [],
    currentAttendance: {},
    currentSessionMeta: {},
    existingSessionId: null,
    currentEditSessionId: null,
    currentEditRecords: [],
    currentLoginEmail: null,
    _selectedReportType: 'section',
    _lastFilteredRecordsForExport: [],
    _lastReportData: []
};

// Bind to window for compatibility with inline/legacy code
Object.keys(state).forEach(key => {
    window[key] = state[key];
    
    // Create getters/setters on window to keep the values in sync
    Object.defineProperty(window, key, {
        get() { return state[key]; },
        set(val) { state[key] = val; },
        configurable: true,
        enumerable: true
    });
});
