const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#task-count');
const emptyState = document.querySelector('#empty-state');
const clearButton = document.querySelector('#clear-completed');
const STORAGE_KEY = 'focus-list-tasks';

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
// Save tasks to localStorage
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
// Render the task list
function render() {
  list.innerHTML = '';
  const remaining = tasks.filter(task => !task.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} remaining`;
  emptyState.hidden = tasks.length > 0;
  clearButton.hidden = !tasks.some(task => task.completed);

  tasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark ${task.text} complete`);
    const label = document.createElement('label');
    label.textContent = task.text;
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete';
    deleteButton.type = 'button';
    deleteButton.textContent = '×';
    deleteButton.setAttribute('aria-label', `Delete ${task.text}`);
    checkbox.addEventListener('change', () => { task.completed = checkbox.checked; save(); render(); });
    deleteButton.addEventListener('click', () => { tasks = tasks.filter(item => item.id !== task.id); save(); render(); });
    item.append(checkbox, label, deleteButton);
    list.append(item);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift({ id: crypto.randomUUID(), text, completed: false });
  save();
  render();
  form.reset();
  input.focus();
});

clearButton.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  save();
  render();
});

render();
//Final submission of the project. All the changes have been made and the code is working fine.
