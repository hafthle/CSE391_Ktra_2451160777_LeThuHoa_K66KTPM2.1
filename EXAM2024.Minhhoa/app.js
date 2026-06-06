let tasks = [];
let selectedPriority = 'High';

fetch('data.json')
  .then(res => res.json())
  .then(data => {
    tasks = data.tasks;
    renderTasks();
  })

function renderTasks() {
  const container = document.getElementById('taskList');

  if (tasks.length === 0) {
    container.innerHTML = '<p class="text-muted text-center">Chưa có task nào.</p>';
    return; 
  }
  container.innerHTML = tasks.map(task => `
    <div class="task-row d-flex align-items-center gap-3">

      <div style="flex:2">
        <div class="task-label">Task</div>
        <div class="task-name">${task.name}</div>
      </div>

      <div style="flex:1.5">
        <div class="task-label">Priority</div>
        <div class="priority-${task.priority.toLowerCase()}">${task.priority}</div>
      </div>

      <div>
        <span class="status-badge">${task.status}</span>
      </div>

      <div>
        <i class="bi bi-circle" style="font-size:1.3rem;color:#ccc;"></i>
      </div>

      <button class="btn-icon edit">
        <i class="bi bi-pencil-square"></i>
      </button>

      <button class="btn-icon delete" onclick="deleteTask(${task.id})">
        <i class="bi bi-trash"></i>
      </button>

    </div>
  `).join(''); 
}

function toggleForm() {
  const form = document.getElementById('addForm');

  if (form.style.display === 'none' || form.style.display === '') {
    form.style.display = 'block';
    document.getElementById('taskInput').value = ''; 
    document.getElementById('taskError').style.display = 'none'; 
    selectPriority('High'); 
  } else {
    form.style.display = 'none';
  }
}

function selectPriority(value) {
  selectedPriority = value; 
  
  ['High', 'Medium', 'Low'].forEach(p => {
    document.getElementById('btn-' + p).className = 'priority-btn';
  });


  document.getElementById('btn-' + value).className = 'priority-btn active-' + value.toLowerCase();
}

function addTask() {
  const input    = document.getElementById('taskInput');
  const errorDiv = document.getElementById('taskError');
  const taskName = input.value.trim(); 

  // ---- VALIDATE ----

  if (taskName === '') {
    errorDiv.textContent   = 'Tên task không được để trống!';
    errorDiv.style.display = 'block';
    input.focus();
    return; 
  }

  if (taskName.length > 100) {
    errorDiv.textContent   = 'Tên task không được quá 100 ký tự!';
    errorDiv.style.display = 'block';
    return; 
  }

  const newTask = {
    id:       Date.now(),       
    name:     taskName,
    priority: selectedPriority,
    status:   'To Do'
  };

  tasks.push(newTask); 
  renderTasks();       
  toggleForm();        
}
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}