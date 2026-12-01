const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

let todos = [];

function renderTodos() {
  todoList.innerHTML = '';

  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];
    const li = document.createElement('li');
    li.className = todo.done ? 'todo-item done' : 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', function () {
      todos[i].done = !todos[i].done;
      renderTodos();
    });

    const span = document.createElement('span');
    span.textContent = todo.text;

    const upBtn = document.createElement('button');
    upBtn.textContent = 'Up';
    upBtn.addEventListener('click', function () {
      if (i > 0) {
        const temp = todos[i - 1];
        todos[i - 1] = todos[i];
        todos[i] = temp;
        renderTodos();
      }
    });

    const downBtn = document.createElement('button');
    downBtn.textContent = 'Down';
    downBtn.addEventListener('click', function () {
      if (i < todos.length - 1) {
        const temp = todos[i + 1];
        todos[i + 1] = todos[i];
        todos[i] = temp;
        renderTodos();
      }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', function () {
      todos.splice(i, 1);
      renderTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(upBtn);
    li.appendChild(downBtn);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  }
}

todoForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (text === '') {
    return;
  }
  todos.push({ text: text, done: false });
  todoInput.value = '';
  renderTodos();
});
