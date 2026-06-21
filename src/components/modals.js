export function initModals() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (typeof window.closeModal === 'function') {
                window.closeModal();
            }
        }
    });
}
