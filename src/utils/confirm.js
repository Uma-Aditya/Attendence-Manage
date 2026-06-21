import { state } from '../state.js';

export function confirmAction(title, msg, onConfirm) {
    const confirmModal = document.getElementById('confirmModal');
    const overlay = document.getElementById('modalOverlay');
    if (!confirmModal || !overlay) return;
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMsg').textContent = msg;
    const btn = document.getElementById('confirmBtn');
    if (btn) {
        btn.onclick = () => { closeModal(); onConfirm(); };
    }
    overlay.classList.remove('hidden');
    confirmModal.classList.remove('hidden');
    setTimeout(() => { 
        if (document.body) document.body.dataset.modalObj = "1"; 
        document.querySelectorAll('.modal').forEach(m => m.parentNode.classList.add('modal-open')); 
    }, 10);
}

export function closeModal() {
    document.querySelectorAll('.modal').forEach(m => {
        m.parentNode.classList.remove('modal-open');
        m.classList.add('hidden');
    });
    const overlay = document.getElementById('modalOverlay');
    if (overlay) overlay.classList.add('hidden');
    state.currentEditSessionId = null;
    state.currentEditRecords = [];
    state.currentStudentId = null;
}

// Bind to window for HTML inline access
window.confirmAction = confirmAction;
window.closeModal = closeModal;
