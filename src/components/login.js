import { showToast } from '../utils/toast.js';

export function initLoginListeners() {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', async () => {
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            const errorEl = document.getElementById('loginError');
            
            if (!email || !password) return showToast("Please enter email and password", "error");
            
            loginBtn.disabled = true;
            loginBtn.textContent = "Logging in...";
            if (errorEl) errorEl.classList.add('hidden');

            try {
                const { error } = await window._sb.auth.signInWithPassword({ email, password });
                if (error) {
                    if (errorEl) {
                        errorEl.textContent = error.message;
                        errorEl.classList.remove('hidden');
                    }
                    loginBtn.disabled = false;
                    loginBtn.textContent = "Login";
                }
            } catch (err) {
                showToast("An unexpected error occurred", "error");
                loginBtn.disabled = false;
                loginBtn.textContent = "Login";
            }
        });
    }

    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', async () => {
            try {
                const { error } = await window._sb.auth.signOut();
                if (error) showToast(error.message, "error");
            } catch (err) {
                showToast("An unexpected error occurred during sign out", "error");
            }
        });
    }
}

// Bind showLogin and showApp compatibility to window
window.showLogin = function () {
    const loginOverlay = document.getElementById('loginOverlay');
    const mainContent = document.getElementById('mainContent');
    if (loginOverlay) loginOverlay.classList.remove('hidden');
    if (mainContent) mainContent.classList.add('hidden');
    
    const emailEl = document.getElementById('loginEmail');
    const passEl = document.getElementById('loginPassword');
    const errEl = document.getElementById('loginError');
    if (emailEl) emailEl.value = '';
    if (passEl) passEl.value = '';
    if (errEl) {
        errEl.textContent = '';
        errEl.classList.add('hidden');
    }
};

window.showApp = function () {
    const loginOverlay = document.getElementById('loginOverlay');
    const mainContent = document.getElementById('mainContent');
    if (loginOverlay) loginOverlay.classList.add('hidden');
    if (mainContent) mainContent.classList.remove('hidden');
    if (typeof window.initApp === 'function') {
        window.initApp();
    }
};
