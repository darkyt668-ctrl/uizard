document.getElementById('addTaskBtn').addEventListener('click', () => {
    const taskName = prompt("Enter new task name:");
    
    if (taskName) {
        const taskList = document.getElementById('taskList');
        
        const newTask = document.createElement('div');
        newTask.className = 'task-item';
        newTask.innerHTML = `
            <div class="task-content">
                <p class="task-title">${taskName}</p>
            </div>
            <span class="chevron">›</span>
        `;
        
        taskList.prepend(newTask);
    }
});