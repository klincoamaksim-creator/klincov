const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const error = document.querySelector('#task-error');
const filter = document.querySelector('#task-filter');
const taskCount = document.querySelector('#task-count');
const activeCount = document.querySelector('#active-count');
const emptyMessage = document.querySelector('#empty-message');
const list = document.querySelector('#task-list');
const clearButton = document.querySelector('#clear-completed');

const storageKey = 'js-02-tasks';
let tasks = loadTasks();
let nextId = 1;

for (const task of tasks) {
    nextId = Math.max(nextId, task.id + 1);
}

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved)) {
            return saved;
        }
    } catch {
        // Если данные прочитать не удалось, начнём с пустого списка.
    }
    return [];
}

function saveTasks() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch {
        // Список работает и без сохранения, если хранилище недоступно.
    }
}

function taskButton(text, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.dataset.action = action;
    return button;
}

function renderTasks() {
    list.replaceChildren();
    let active = 0;

    for (const task of tasks) {
        if (!task.completed) {
            active++;
        }

        if (filter.value === 'active' && task.completed) {
            continue;
        }
        if (filter.value === 'completed' && !task.completed) {
            continue;
        }

        const item = document.createElement('li');
        item.classList.add('task');
        item.dataset.id = task.id;
        if (task.completed) {
            item.classList.add('completed');
        }

        const title = document.createElement('span');
        title.textContent = task.title;

        const toggle = taskButton(task.completed ? 'Вернуть' : 'Выполнить', 'toggle');
        const rename = taskButton('Изменить', 'rename');
        const remove = taskButton('Удалить', 'remove');

        item.append(title, toggle, rename, remove);
        list.append(item);
    }

    taskCount.textContent = 'Всего задач: ' + tasks.length;
    activeCount.textContent = 'Активных задач: ' + active;
    emptyMessage.hidden = list.children.length > 0;
    emptyMessage.textContent = 'Нет задач для показа.';
    clearButton.disabled = active === tasks.length;
}

function titleError(title) {
    if (title.length < 3 || title.length > 80) {
        return 'Введи название от 3 до 80 символов.';
    }
    return '';
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    error.textContent = titleError(title);
    if (error.textContent) {
        titleInput.setAttribute('aria-invalid', 'true');
        titleInput.focus();
        return;
    }

    tasks.push({ id: nextId, title: title, completed: false });
    nextId++;
    form.reset();
    titleInput.removeAttribute('aria-invalid');
    saveTasks();
    renderTasks();
});

titleInput.addEventListener('input', function () {
    error.textContent = '';
    titleInput.removeAttribute('aria-invalid');
});

list.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) {
        return;
    }

    const id = Number(button.closest('li').dataset.id);
    const task = tasks.find(task => task.id === id);

    if (button.dataset.action === 'toggle') {
        task.completed = !task.completed;
    } else if (button.dataset.action === 'remove') {
        tasks = tasks.filter(task => task.id !== id);
    } else if (button.dataset.action === 'rename') {
        const value = prompt('Новое название задачи', task.title);
        if (value === null) {
            return;
        }

        const title = value.trim();
        const message = titleError(title);
        if (message) {
            alert(message);
            return;
        }
        task.title = title;
    }

    saveTasks();
    renderTasks();
});

filter.addEventListener('change', renderTasks);

clearButton.addEventListener('click', function () {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

renderTasks();
