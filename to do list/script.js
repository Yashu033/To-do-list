let data = { lists: [] };
let currentListIndex = 0;

const listSelector = document.getElementById('list-selector');
const taskList = document.getElementById('task-list');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskDatetime = document.getElementById('task-datetime');
const addListBtn = document.getElementById('add-list-btn');
const currentListTitle = document.getElementById('current-list-title');

// Load data from localStorage
function loadData() {
    const stored = localStorage.getItem('todoData');
    if (stored) {
        data = JSON.parse(stored);
    } else {
        // Default list
        data.lists.push({ name: 'Default', tasks: [] });
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('todoData', JSON.stringify(data));
}

// Render lists
function renderLists() {
    listSelector.innerHTML = '';
    data.lists.forEach((list, index) => {
        const li = document.createElement('li');
        li.classList.add('list-item');
        
        const nameSpan = document.createElement('span');
        nameSpan.textContent = list.name;
        nameSpan.style.flex = '1';
        nameSpan.style.cursor = 'pointer';
        nameSpan.addEventListener('click', () => selectList(index));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.style.background = '#dc3545';
        deleteBtn.style.marginLeft = 'auto';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteList(index);
        });
        
        li.appendChild(nameSpan);
        li.appendChild(deleteBtn);
        
        if (index === currentListIndex) {
            li.classList.add('active');
        }
        listSelector.appendChild(li);
    });
}

// Select list
function selectList(index) {
    currentListIndex = index;
    currentListTitle.textContent = data.lists[index].name;
    renderLists();
    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    const tasks = data.lists[currentListIndex].tasks;
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.classList.add('task-item');
        if (task.completed) {
            li.classList.add('completed');
        }

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleComplete(index));

        const text = document.createElement('span');
        text.classList.add('task-text');
        text.textContent = task.text;

        const datetime = document.createElement('span');
        datetime.classList.add('task-datetime');
        if (task.datetime) {
            datetime.textContent = new Date(task.datetime).toLocaleString();
        }

        const actions = document.createElement('div');
        actions.classList.add('task-actions');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => editTask(index));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.style.background = '#dc3545';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(datetime);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

// Add task
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    const datetime = taskDatetime.value;
    if (text) {
        data.lists[currentListIndex].tasks.push({
            text,
            datetime,
            completed: false
        });
        saveData();
        renderTasks();
        taskInput.value = '';
        taskDatetime.value = '';
    }
});

// Toggle complete
function toggleComplete(index) {
    data.lists[currentListIndex].tasks[index].completed = !data.lists[currentListIndex].tasks[index].completed;
    saveData();
    renderTasks();
}

// Edit task
function editTask(index) {
    const task = data.lists[currentListIndex].tasks[index];
    const newText = prompt('Edit task:', task.text);
    if (newText !== null && newText.trim()) {
        task.text = newText.trim();
        const newDatetime = prompt('Edit date/time (leave empty for none):', task.datetime || '');
        task.datetime = newDatetime || null;
        saveData();
        renderTasks();
    }
}

// Delete task
function deleteTask(index) {
    if (confirm('Delete this task?')) {
        data.lists[currentListIndex].tasks.splice(index, 1);
        saveData();
        renderTasks();
    }
}

// Delete list
function deleteList(index) {
    if (data.lists.length === 1) {
        alert('Cannot delete the last list!');
        return;
    }
    if (confirm(`Delete list "${data.lists[index].name}"?`)) {
        data.lists.splice(index, 1);
        if (currentListIndex >= data.lists.length) {
            currentListIndex = data.lists.length - 1;
        }
        saveData();
        renderLists();
        selectList(currentListIndex);
    }
}

// Add list
addListBtn.addEventListener('click', () => {
    const name = prompt('New list name:');
    if (name && name.trim()) {
        data.lists.push({ name: name.trim(), tasks: [] });
        saveData();
        renderLists();
    }
});

// Initialize
loadData();
renderLists();
renderTasks();