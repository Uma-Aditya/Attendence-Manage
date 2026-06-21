export function showToast(message, type = 'info', duration = 3000) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    toast.classList.remove('hidden');
    if (toast._timeout) clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.className = `toast hidden`;
    }, duration);
}

// Bind to window for compatibility with inline scripts
window.showToast = showToast;
