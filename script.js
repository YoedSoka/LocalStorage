const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const counter = document.getElementById('counter');


let tasks = loadTasks();
renderTasks();


addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();
});


function addTask() {
    const text = taskInput.value.trim();
    
    if (text === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    tasks.push(task);
    saveTasks();
    renderTasks();
    
    taskInput.value = '';
    taskInput.focus();
}


function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    
    saveTasks();
    renderTasks();
}


function renderTasks() {
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.onclick = () => toggleTask(task.id);
        
        li.innerHTML = `
            <div class="task-text">${task.text}</div>
        `;
        
        taskList.appendChild(li);
    });
    
    updateCounter();
}


function updateCounter() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    counter.textContent = `Tareas: ${total} (${completed} completadas)`;
}


function saveTasks() {
    const tasksString = tasks.map(task => 
        `${task.id},${task.completed},${task.text}`
    ).join(';');
    
    localStorage.setItem('tasks', tasksString);
}


function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (!data) return [];
    
    return data.split(';').map(item => {
        const [id, completed, ...textParts] = item.split(',');
        return {
            id: parseInt(id),
            completed: completed === 'true',
            text: textParts.join(',')
        };
    });
}