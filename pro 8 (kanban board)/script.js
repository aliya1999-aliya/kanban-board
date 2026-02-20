let draggedTask = null;

function addTask(status) {
  const text = prompt("Enter task:");
  if (!text) return;

  const task = createTask(text);
  document.querySelector(`[data-status="${status}"] .task-list`).appendChild(task);
  saveTasks();
}

function createTask(text) {
  const div = document.createElement("div");
  div.className = "task";
  div.draggable = true;

  div.innerHTML = `
    <span>${text}</span>
    <button onclick="deleteTask(this)">×</button>
  `;

  div.addEventListener("dragstart", () => {
    draggedTask = div;
  });

  return div;
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e, status) {
  e.preventDefault();
  if (draggedTask) {
    document.querySelector(`[data-status="${status}"] .task-list`).appendChild(draggedTask);
    saveTasks();
  }
}

function deleteTask(btn) {
  btn.parentElement.remove();
  saveTasks();
}

/* ---------- Local Storage ---------- */
function saveTasks() {
  const data = {};
  document.querySelectorAll(".column").forEach(col => {
    const status = col.dataset.status;
    data[status] = [];
    col.querySelectorAll(".task span").forEach(task => {
      data[status].push(task.innerText);
    });
  });
  localStorage.setItem("kanban", JSON.stringify(data));
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("kanban"));
  if (!data) return;

  Object.keys(data).forEach(status => {
    const list = document.querySelector(`[data-status="${status}"] .task-list`);
    data[status].forEach(text => {
      list.appendChild(createTask(text));
    });
  });
}

loadTasks();
