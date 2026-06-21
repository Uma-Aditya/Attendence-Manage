export function formatDateDisplay(dtStr) {
    if (!dtStr) return '';
    const d = new Date(dtStr);
    if (isNaN(d.valueOf())) return dtStr;
    return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
}

// Bind to window for compatibility
window.formatDateDisplay = formatDateDisplay;
