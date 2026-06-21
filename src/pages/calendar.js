/**
 * calendar.js — Kanban Task Board for AttendAura
 * Single source of truth. All logic here; calendar.html has zero inline scripts.
 */

const STORAGE_KEY = 'attendaura_kanban_v2';

let cards = [];
let dragCardId = null;
let editId = null;

// ── Colour maps ─────────────────────────────────────────────────────────────
const PRIORITY_COLORS = { high: '#B04040', medium: '#C9883A', low: '#2E6B42' };
const PRIORITY_BG     = { high: 'rgba(176,64,64,0.1)', medium: 'rgba(201,136,58,0.1)', low: 'rgba(46,107,66,0.1)' };
const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' };

// ── Persistence ─────────────────────────────────────────────────────────────
function defaultCards() {
    return [
        { id: 'k1', col: 'todo',       title: 'Send weekly attendance summary',   desc: 'Email to all department heads',   priority: 'high',   tag: 'Admin',   due: '', created: Date.now() - 86400000 * 2 },
        { id: 'k2', col: 'todo',       title: 'Follow up: 5 students below 75%',  desc: 'CSE-A batch',                     priority: 'high',   tag: 'CSE-A',   due: '', created: Date.now() - 86400000 },
        { id: 'k3', col: 'inprogress', title: 'Mark attendance for CSE-B',        desc: 'Database Systems session',        priority: 'medium', tag: 'CSE-B',   due: '', created: Date.now() - 3600000 * 3 },
        { id: 'k4', col: 'inprogress', title: 'Generate monthly reports',         desc: '',                                priority: 'medium', tag: 'Reports', due: '', created: Date.now() - 3600000 },
        { id: 'k5', col: 'review',     title: 'Verify IT-A section mapping',      desc: 'Check if students match roster',  priority: 'low',    tag: 'IT-A',    due: '', created: Date.now() - 86400000 * 3 },
        { id: 'k6', col: 'done',       title: 'Upload ECE-B student roster',      desc: '2nd Year batch (2024-28)',         priority: 'low',    tag: 'ECE-B',   due: '', created: Date.now() - 86400000 * 5 },
        { id: 'k7', col: 'done',       title: 'Configure academic years',         desc: '2023-27, 2024-28 set up',         priority: 'low',    tag: 'Setup',   due: '', created: Date.now() - 86400000 * 7 },
    ];
}

function loadCards() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        // migrate from old key
        const oldRaw = localStorage.getItem('attendaura_kanban_v1');
        if (raw) {
            cards = JSON.parse(raw);
        } else if (oldRaw) {
            // migrate old data, add 'due' field if missing
            const old = JSON.parse(oldRaw);
            cards = old.map(c => ({ due: '', ...c }));
            saveCards();
        } else {
            cards = defaultCards();
            saveCards();
        }
    } catch {
        cards = defaultCards();
        saveCards();
    }
}

function saveCards() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function escHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function relTime(ts) {
    const diff = Date.now() - ts;
    if (diff < 60000)   return 'Just now';
    if (diff < 3600000) return Math.round(diff / 60000) + 'm ago';
    if (diff < 86400000) return Math.round(diff / 3600000) + 'h ago';
    return Math.round(diff / 86400000) + 'd ago';
}

function fmtDue(due) {
    if (!due) return '';
    try {
        const d = new Date(due + 'T00:00:00');
        const today = new Date(); today.setHours(0,0,0,0);
        const diff = d - today;
        const isOverdue = diff < 0;
        const isSoon    = diff >= 0 && diff <= 86400000 * 2;
        const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        const color = isOverdue ? '#B04040' : (isSoon ? '#C9883A' : 'var(--text-secondary)');
        const prefix = isOverdue ? '⚠ ' : '📅 ';
        return `<span style="font-size:10px;font-weight:600;color:${color}">${prefix}${label}</span>`;
    } catch { return ''; }
}

// ── Render ───────────────────────────────────────────────────────────────────
export function renderAll() {
    const COLS = ['todo', 'inprogress', 'review', 'done'];
    const EMPTY_MSGS = {
        todo:       'No tasks yet. Click "+ Add card" to get started.',
        inprogress: 'Nothing in progress. Drag a card here.',
        review:     'No items to review.',
        done:       'No completed tasks yet.',
    };

    COLS.forEach(col => {
        const colCards = cards.filter(c => c.col === col);
        const body  = document.getElementById('body-' + col);
        const count = document.getElementById('count-' + col);
        if (!body || !count) return;

        count.textContent = colCards.length;

        if (colCards.length === 0) {
            body.innerHTML = `
              <div style="padding:24px 12px;text-align:center;color:var(--text-muted);font-size:11.5px;line-height:1.5;user-select:none">
                ${EMPTY_MSGS[col]}
              </div>`;
            return;
        }

        body.innerHTML = colCards.map(c => `
          <div class="kanban-card" id="kcard-${c.id}" draggable="true">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
              <div class="kanban-card-title">${escHtml(c.title)}</div>
              <div style="display:flex;gap:4px;flex-shrink:0">
                <button data-edit="${c.id}" title="Edit" class="kcard-edit"
                  style="opacity:0;transition:opacity 0.15s;color:var(--accent);font-size:12px;line-height:1;background:none;border:none;cursor:pointer;padding:2px">✎</button>
                <button data-del="${c.id}" title="Delete" class="kcard-del"
                  style="opacity:0;transition:opacity 0.15s;color:var(--text-muted);font-size:13px;line-height:1;background:none;border:none;cursor:pointer;padding:2px">✕</button>
              </div>
            </div>
            ${c.desc ? `<div style="font-size:11px;color:var(--text-secondary);line-height:1.45;margin-top:2px">${escHtml(c.desc)}</div>` : ''}
            <div class="kanban-card-meta" style="margin-top:6px">
              <span class="kanban-card-dot" style="background:${PRIORITY_COLORS[c.priority] || '#8A8070'}"></span>
              <span style="color:${PRIORITY_COLORS[c.priority] || '#8A8070'};font-weight:700;font-size:10px;background:${PRIORITY_BG[c.priority]};padding:1px 6px;border-radius:4px">${PRIORITY_LABELS[c.priority] || c.priority}</span>
              ${c.tag ? `<span style="background:var(--cream-elevated);border:1px solid var(--cream-border);border-radius:999px;padding:1px 8px;font-size:10px;font-weight:600;color:var(--text-secondary)">${escHtml(c.tag)}</span>` : ''}
              ${fmtDue(c.due)}
              <span style="margin-left:auto;font-size:10px;color:var(--text-muted)">${relTime(c.created)}</span>
            </div>
          </div>
        `).join('');

        // Attach all events via JS (no inline onclick — avoids CSP issues inside Vite)
        body.querySelectorAll('.kanban-card').forEach(el => {
            const id = el.id.replace('kcard-', '');

            // Hover: show action buttons
            el.addEventListener('mouseenter', () => {
                el.querySelector('.kcard-del')?.style.setProperty('opacity', '1');
                el.querySelector('.kcard-edit')?.style.setProperty('opacity', '1');
            });
            el.addEventListener('mouseleave', () => {
                el.querySelector('.kcard-del')?.style.setProperty('opacity', '0');
                el.querySelector('.kcard-edit')?.style.setProperty('opacity', '0');
            });

            // Double-click → edit
            el.addEventListener('dblclick', e => {
                if (e.target.closest('.kcard-del') || e.target.closest('.kcard-edit')) return;
                openEdit(id);
            });

            // Drag
            el.addEventListener('dragstart', e => {
                dragCardId = id;
                setTimeout(() => el.classList.add('dragging'), 0);
                e.dataTransfer.effectAllowed = 'move';
                e.stopPropagation();
            });
            el.addEventListener('dragend', () => {
                el.classList.remove('dragging');
                document.querySelectorAll('.kanban-col').forEach(c => c.classList.remove('drag-over'));
            });
        });

        // Edit buttons
        body.querySelectorAll('.kcard-edit').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                openEdit(btn.dataset.edit);
            });
        });

        // Delete buttons
        body.querySelectorAll('.kcard-del').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                cards = cards.filter(c => c.id !== btn.dataset.del);
                saveCards();
                renderAll();
            });
        });
    });
}

// ── Modal ────────────────────────────────────────────────────────────────────
function openModal(titleText, col) {
    editId = null;
    const modal = document.getElementById('kanbanAddModal');
    if (!modal) return;
    document.getElementById('kanbanModalTitle').textContent = titleText;
    document.getElementById('kanbanInputTitle').value = '';
    document.getElementById('kanbanInputDesc').value  = '';
    document.getElementById('kanbanInputCol').value   = col || 'todo';
    document.getElementById('kanbanInputPriority').value = 'medium';
    document.getElementById('kanbanInputTag').value   = '';
    document.getElementById('kanbanInputDue').value   = '';
    modal.classList.remove('hidden');
    setTimeout(() => document.getElementById('kanbanInputTitle')?.focus(), 50);
}

function openEdit(id) {
    const card = cards.find(c => c.id === id);
    if (!card) return;
    editId = id;
    const modal = document.getElementById('kanbanAddModal');
    if (!modal) return;
    document.getElementById('kanbanModalTitle').textContent = 'Edit Task';
    document.getElementById('kanbanInputTitle').value = card.title;
    document.getElementById('kanbanInputDesc').value  = card.desc || '';
    document.getElementById('kanbanInputCol').value   = card.col;
    document.getElementById('kanbanInputPriority').value = card.priority;
    document.getElementById('kanbanInputTag').value   = card.tag || '';
    document.getElementById('kanbanInputDue').value   = card.due || '';
    modal.classList.remove('hidden');
    setTimeout(() => document.getElementById('kanbanInputTitle')?.focus(), 50);
}

function closeModal() {
    const modal = document.getElementById('kanbanAddModal');
    if (modal) modal.classList.add('hidden');
    editId = null;
}

function saveCard() {
    const titleEl = document.getElementById('kanbanInputTitle');
    const title   = titleEl?.value.trim();
    if (!title) {
        titleEl?.focus();
        titleEl?.classList.add('!border-danger');
        setTimeout(() => titleEl?.classList.remove('!border-danger'), 1500);
        return;
    }

    const colVal      = document.getElementById('kanbanInputCol').value;
    const descVal     = document.getElementById('kanbanInputDesc').value.trim();
    const priorityVal = document.getElementById('kanbanInputPriority').value;
    const tagVal      = document.getElementById('kanbanInputTag').value.trim();
    const dueVal      = document.getElementById('kanbanInputDue').value;

    if (editId) {
        const card = cards.find(c => c.id === editId);
        if (card) {
            card.title    = title;
            card.desc     = descVal;
            card.col      = colVal;
            card.priority = priorityVal;
            card.tag      = tagVal;
            card.due      = dueVal;
        }
    } else {
        cards.push({
            id:       'k' + Date.now(),
            col:      colVal,
            title,
            desc:     descVal,
            priority: priorityVal,
            tag:      tagVal,
            due:      dueVal,
            created:  Date.now(),
        });
    }

    saveCards();
    renderAll();
    closeModal();
}

// ── Drag & Drop (window-exposed for ondragover/ondrop in HTML) ────────────────
window.kanbanDragOver = colEl => {
    document.querySelectorAll('.kanban-col').forEach(el => el.classList.remove('drag-over'));
    colEl.classList.add('drag-over');
};
window.kanbanDragLeave = colEl => {
    colEl.classList.remove('drag-over');
};
window.kanbanDrop = (e, col) => {
    e.preventDefault();
    document.querySelectorAll('.kanban-col').forEach(el => el.classList.remove('drag-over'));
    if (!dragCardId) return;
    const card = cards.find(c => c.id === dragCardId);
    if (card) { card.col = col; saveCards(); renderAll(); }
    dragCardId = null;
};

// ── Public API (window-exposed for onclick attrs in calendar.html) ────────────
window.kanbanOpenAdd    = col  => openModal('Add Task', col);
window.kanbanOpenEdit   = id   => openEdit(id);
window.kanbanSaveCard   = ()   => saveCard();
window.kanbanCloseModal = ()   => closeModal();
window.kanbanClearDone  = ()   => {
    if (cards.filter(c => c.col === 'done').length === 0) return;
    cards = cards.filter(c => c.col !== 'done');
    saveCards();
    renderAll();
};

// ── Keyboard shortcuts ────────────────────────────────────────────────────────
function handleKeyboard(e) {
    const modal = document.getElementById('kanbanAddModal');
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Enter' && !e.shiftKey) {
        const active = document.activeElement?.id;
        // Save on Enter unless cursor is in the textarea (desc)
        if (active !== 'kanbanInputDesc') {
            e.preventDefault();
            saveCard();
        }
    }
}

// ── Init (called from main.js after HTML injection) ──────────────────────────
export function initKanban() {
    loadCards();
    renderAll();
    // Remove old listener if page navigated to multiple times (avoids duplication)
    document.removeEventListener('keydown', handleKeyboard);
    document.addEventListener('keydown', handleKeyboard);
}

window.initKanban = initKanban;
