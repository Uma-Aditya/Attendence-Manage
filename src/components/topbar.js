export function initTopbar() {
    const todayDisp = document.getElementById('todayDisplay');
    if (todayDisp) {
        todayDisp.textContent = new Date().toLocaleDateString('en-IN', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
        });
    }
}

// Called from main.js showPage() to update mobile topbar page title
export function updateMobilePageTitle(pageName) {
    const el = document.getElementById('pageTitle');
    if (el) el.textContent = pageName;
}
