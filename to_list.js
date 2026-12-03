const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function showTasks() {
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    if (task.done) item.classList.add('done');

    const text = document.createElement('span');
    text.textContent = task.name;
    text.onclick = () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
    };

    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
    };

    item.append(text, remove);
    list.append(item);
  });
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  showTasks();
}

form.onsubmit = event => {
  event.preventDefault();
  tasks.push({ name: input.value.trim(), done: false });
  input.value = '';
  saveTasks();
};

showTasks();