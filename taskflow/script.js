/* ========== STATE ========== */
let tasks = JSON.parse(localStorage.getItem('taskflow_tasks')) || [];
let currentFilter = 'all';
let searchQuery = '';
let editingId = null;
let draggedId = null;

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ========== INITIAL SEED DATA ========== */
if (tasks.length === 0) {
  tasks = [
    { id: uid(), title:'Design new landing page', desc:'Create hero, features, and pricing sections for Q2 launch', priority:'high', status:'todo', due: dateOffset(3), created: Date.now() },
    { id: uid(), title:'Fix checkout bug', desc:'Users reporting payment failures on Safari browsers', priority:'high', status:'progress', due: dateOffset(1), created: Date.now() },
    { id: uid(), title:'Write API documentation', desc:'Document all endpoints for the v2 API release', priority:'medium', status:'todo', due: dateOffset(7), created: Date.now() },
    { id: uid(), title:'Update onboarding emails', desc:'Rewrite the welcome sequence for better activation', priority:'low', status:'progress', due: dateOffset(5), created: Date.now() },
    { id: uid(), title:'Deploy v2.4.0 release', desc:'Merge release branch and push to production', priority:'medium', status:'done', due: dateOffset(-2), created: Date.now() },
    { id: uid(), title:'Migrate database schema', desc:'Add new columns for team workspaces feature', priority:'high', status:'progress', due: dateOffset(2), created: Date.now() }
  ];
  save();
}

/* ========== HELPERS ========== */
function uid() { return 't_' + Math.random().toString(36).slice(2, 10); }
function save() { localStorage.setItem('taskflow_tasks', JSON.stringify(tasks)); }
function dateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
function formatDate(iso) {
  if (!iso) return 'No due date';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric' });
}
function isOverdue(iso) {
  if (!iso) return false;
  return new Date(iso + 'T23:59:59') < new Date();
}

/* ========== RENDER ========== */
function render() {
  const filtered = tasks.filter(t => {
    const matchesFilter = currentFilter === 'all' || t.priority === currentFilter;
    const matchesSearch = !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.desc || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  ['todo', 'progress', 'done'].forEach(status => {
    const body = $(`[data-drop="${status}"]`);
    const items = filtered.filter(t => t.status === status);

    $(`[data-count="${status}"]`).textContent = items.length;

    if (items.length === 0) {
      body.innerHTML = `
        <div class="column-empty">
          <i class="fas fa-inbox"></i>
          No tasks here
        </div>
      `;
    } else {
      body.innerHTML = items.map(t => `
        <div class="task-card" draggable="true" data-id="${t.id}">
          <span class="task-priority ${t.priority}">${t.priority}</span>
          <div class="task-title">${escapeHtml(t.title)}</div>
          ${t.desc ? `<div class="task-desc">${escapeHtml(t.desc)}</div>` : ''}
          <div class="task-meta">
            <div class="task-due ${isOverdue(t.due) && t.status !== 'done' ? 'overdue' : ''}">
              <i class="fas fa-calendar"></i>
              ${formatDate(t.due)}
            </div>
            <div class="task-actions">
              <button class="edit" data-edit="${t.id}" title="Edit"><i class="fas fa-pen"></i></button>
              <button class="delete" data-delete="${t.id}" title="Delete"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        </div>
      `).join('');
    }
  });

  bindDragDrop();
  updateStats();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ========== STATS ========== */
function updateStats() {
  const total = tasks.length;
  const done = tasks.filter(t => t.status === 'done').length;
  const progress = tasks.filter(t => t.status === 'progress').length;
  const overdue = tasks.filter(t => t.status !== 'done' && isOverdue(t.due)).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  $('#totalTasks').textContent = total;
  $('#doneTasks').textContent = done;
  $('#progressTasks').textContent = progress;
  $('#overdueTasks').textContent = overdue;
  $('#progressPercent').textContent = percent + '%';
  $('#progressFill').style.width = percent + '%';
}

/* ========== MODAL ========== */
function openModal(task = null) {
  editingId = task ? task.id : null;
  $('#modalTitle').textContent = task ? 'Edit Task' : 'New Task';
  $('#taskId').value = task ? task.id : '';
  $('#taskTitle').value = task ? task.title : '';
  $('#taskDesc').value = task ? (task.desc || '') : '';
  $('#taskPriority').value = task ? task.priority : 'medium';
  $('#taskStatus').value = task ? task.status : 'todo';
  $('#taskDue').value = task ? (task.due || '') : '';
  $('#modalOverlay').classList.add('show');
  setTimeout(() => $('#taskTitle').focus(), 100);
}
function closeModal() {
  $('#modalOverlay').classList.remove('show');
  editingId = null;
}

/* ========== FORM SUBMIT ========== */
$('#taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    title: $('#taskTitle').value.trim(),
    desc: $('#taskDesc').value.trim(),
    priority: $('#taskPriority').value,
    status: $('#taskStatus').value,
    due: $('#taskDue').value
  };
  if (!data.title) return;

  if (editingId) {
    const task = tasks.find(t => t.id === editingId);
    Object.assign(task, data);
    showToast('Task updated');
  } else {
    tasks.push({ id: uid(), ...data, created: Date.now() });
    showToast('Task created');
  }
  save(); render(); closeModal();
});

/* ========== BOARD EVENTS ========== */
$('#board').addEventListener('click', (e) => {
  const editBtn = e.target.closest('[data-edit]');
  const delBtn = e.target.closest('[data-delete]');
  const addBtn = e.target.closest('[data-add]');

  if (editBtn) {
    const task = tasks.find(t => t.id === editBtn.dataset.edit);
    if (task) openModal(task);
    return;
  }
  if (delBtn) {
    const id = delBtn.dataset.delete;
    if (confirm('Delete this task?')) {
      tasks = tasks.filter(t => t.id !== id);
      save(); render(); showToast('Task deleted');
    }
    return;
  }
  if (addBtn) {
    openModal();
    $('#taskStatus').value = addBtn.dataset.add;
    return;
  }
});

/* ========== DRAG & DROP ========== */
function bindDragDrop() {
  $$('.task-card').forEach(card => {
    card.addEventListener('dragstart', () => {
      draggedId = card.dataset.id;
      card.classList.add('dragging');
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      draggedId = null;
    });
  });

  $$('.column-body').forEach(body => {
    body.addEventListener('dragover', (e) => {
      e.preventDefault();
      body.classList.add('drag-over');
    });
    body.addEventListener('dragleave', () => {
      body.classList.remove('drag-over');
    });
    body.addEventListener('drop', (e) => {
      e.preventDefault();
      body.classList.remove('drag-over');
      if (!draggedId) return;
      const task = tasks.find(t => t.id === draggedId);
      if (task) {
        task.status = body.dataset.drop;
        save(); render();
        showToast(`Moved to ${body.dataset.drop}`);
      }
    });
  });
}

/* ========== FILTERS ========== */
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

/* ========== SEARCH ========== */
$('#searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  render();
});

/* ========== NEW TASK BUTTON ========== */
$('#newTaskBtn').addEventListener('click', () => openModal());
$('#modalClose').addEventListener('click', closeModal);
$('#cancelBtn').addEventListener('click', closeModal);
$('#modalOverlay').addEventListener('click', (e) => {
  if (e.target === $('#modalOverlay')) closeModal();
});

/* ========== THEME TOGGLE ========== */
$('#themeToggle').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  $('#themeToggle').innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  localStorage.setItem('taskflow_theme', isDark ? 'light' : 'dark');
});

// Load saved theme
if (localStorage.getItem('taskflow_theme') === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  $('#themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
}

/* ========== TOAST ========== */
let toastTimer;
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ========== INIT ========== */
render();