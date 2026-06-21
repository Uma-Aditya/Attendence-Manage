export function initSidebarListeners() {
    // Nav link clicks → navigate + close sidebar on mobile
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (typeof window.showPage === 'function') {
                window.showPage(e.currentTarget.dataset.page);
            }
            // Auto-close on mobile after navigating
            if (window.innerWidth <= 900) {
                closeMobileSidebar();
            }
        });
    });

    // Hamburger toggle
    document.getElementById('menuBtn')?.addEventListener('click', () => {
        const sidebar  = document.getElementById('sidebar');
        const backdrop = document.getElementById('sidebarBackdrop');
        const isOpen   = sidebar.classList.contains('open');
        if (isOpen) {
            closeMobileSidebar();
        } else {
            sidebar.classList.add('open');
            if (backdrop) backdrop.classList.remove('hidden');
        }
    });

    // Click outside sidebar → close
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebar');
        if (sidebar && sidebar.classList.contains('open') && window.innerWidth <= 900) {
            if (!sidebar.contains(e.target) && e.target.id !== 'menuBtn' && !e.target.closest('#menuBtn')) {
                closeMobileSidebar();
            }
        }
    });
}

function closeMobileSidebar() {
    const sidebar  = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar)  sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.add('hidden');
}

// Expose for use in sidebar.html onclick attrs (close button inside sidebar)
window.closeMobileSidebar = closeMobileSidebar;
