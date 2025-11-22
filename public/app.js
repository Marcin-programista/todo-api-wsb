const tasksContainer = document.getElementById('tasks-container');
const form = document.getElementById('task-form');
const refreshBtn = document.getElementById('refresh-btn');
const formError = document.getElementById('form-error');

const API_BASE = ''; // relative to same origin

async function fetchTasks() {
  try {
    const res = await fetch(`${API_BASE}/tasks`);
    if (!res.ok) {
      throw new Error('Nie udało się pobrać zadań');
    }
    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    console.error(err);
    tasksContainer.innerHTML = `<p class="empty-info">Błąd podczas pobierania zadań. Sprawdź, czy backend działa.</p>`;
  }
}

function renderTasks(tasks) {
  if (!tasks || tasks.length === 0) {
    tasksContainer.innerHTML = '<p class="empty-info">Brak zadań. Dodaj pierwsze zadanie powyżej. 🎯</p>';
    return;
  }

  tasksContainer.innerHTML = '';

  tasks
    .slice()
    .sort((a, b) => {
      if (a.completed === b.completed) {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      return a.completed ? 1 : -1;
    })
    .forEach((task) => {
      const item = document.createElement('div');
      item.className = 'task-item' + (task.completed ? ' task-completed' : '');

      const checkboxWrapper = document.createElement('div');
      checkboxWrapper.className = 'task-checkbox-wrapper';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = !!task.completed;
      checkbox.addEventListener('change', () => toggleCompleted(task));

      checkboxWrapper.appendChild(checkbox);

      const content = document.createElement('div');
      content.className = 'task-content';

      const titleRow = document.createElement('div');
      titleRow.className = 'task-title-row';

      const title = document.createElement('div');
      title.className = 'task-title';
      title.textContent = task.title;

      const badge = document.createElement('div');
      badge.className = 'task-badge';
      badge.textContent = task.completed ? 'Zakończone' : 'Aktywne';

      titleRow.appendChild(title);
      titleRow.appendChild(badge);

      const meta = document.createElement('div');
      meta.className = 'task-meta';

      if (task.createdAt) {
        const created = document.createElement('span');
        created.textContent = 'Utworzone: ' + formatDate(task.createdAt);
        meta.appendChild(created);
      }

      if (task.updatedAt) {
        const updated = document.createElement('span');
        updated.textContent = 'Zmienione: ' + formatDate(task.updatedAt);
        meta.appendChild(updated);
      }

      const desc = document.createElement('div');
      desc.className = 'task-desc';
      desc.textContent = task.description || '';

      content.appendChild(titleRow);
      content.appendChild(meta);
      if (task.description) {
        content.appendChild(desc);
      }

      item.appendChild(checkboxWrapper);
      item.appendChild(content);

      tasksContainer.appendChild(item);
    });
}

function formatDate(isoString) {
  try {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleString('pl-PL');
  } catch {
    return isoString;
  }
}

async function createTask(evt) {
  evt.preventDefault();
  formError.classList.add('hidden');
  formError.textContent = '';

  const title = form.title.value.trim();
  const description = form.description.value.trim();

  if (!title) {
    formError.textContent = 'Tytuł jest wymagany.';
    formError.classList.remove('hidden');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Nie udało się dodać zadania');
    }

    form.reset();
    await fetchTasks();
  } catch (err) {
    console.error(err);
    formError.textContent = err.message;
    formError.classList.remove('hidden');
  }
}

async function toggleCompleted(task) {
  try {
    const res = await fetch(`${API_BASE}/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        completed: !task.completed
      })
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Nie udało się zaktualizować zadania');
    }

    await fetchTasks();
  } catch (err) {
    console.error(err);
    alert('Wystąpił błąd podczas zapisu. Sprawdź konsolę.');
  }
}

form.addEventListener('submit', createTask);
refreshBtn.addEventListener('click', fetchTasks);

fetchTasks();
