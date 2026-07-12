function createDiv(className) {
    const newDiv = document.createElement('div');
    newDiv.setAttribute('class', className);
    return newDiv;
}

function removeTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasks();
    renderTasks();
}

function modifyTaskStatus(taskId) {
    for (const task of tasks) {
        if (task.id == taskId) {
            task.completed = !task.completed;
            break;
        }
    }
    saveTasks();
    renderTasks();
}

function addTask() {
    if (inputText.value.trim() === '') {
        alert('Please type your todo')
    } else {
        // create task object and add him to tasks array list
        const taskId = Date.now();
        tasks.push({
            id: taskId,
            text: inputText.value,
            completed: false
        });

        //reset input field 
        inputText.value = '';

        saveTasks();
        renderTasks();
    }
}

function renderTasks() {
    taskListDiv.innerHTML = "";
    for (const task of tasks) {
        //create task div
        const newTaskDiv = createDiv('task');

        //create text div
        const textDiv = createDiv('task-text');

        //add the input task to div text
        textDiv.innerHTML = task.text;

        //create button check div
        const buttonCheck = createDiv('button-check');
        if (task.completed) {
            buttonCheck.innerHTML = '<img src="images/circle-check-solid-full.svg">';
            textDiv.style.textDecoration = 'line-through';

        }
        buttonCheck.addEventListener('click', () => {
            modifyTaskStatus(task.id);
        });

        //create button delete div
        const deleteTaskButton = createDiv('button-delete');
        deleteTaskButton.innerHTML = '<img src="images/trash-can-regular-full.svg">';
        deleteTaskButton.addEventListener('click', () => {
            removeTask(task.id);
        })

        //add all divs to div list
        newTaskDiv.append(buttonCheck);
        newTaskDiv.append(textDiv);
        newTaskDiv.append(deleteTaskButton)
        taskListDiv.append(newTaskDiv);

    }
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

function resetTasks() {
    tasks = []
    saveTasks();
    renderTasks();

}

let tasks = []
const submitTaskButton = document.getElementsByClassName('add-task-button')[0];
const inputText = document.getElementsByClassName('input-task-box')[0];
const taskListDiv = document.getElementsByClassName('list')[0];

submitTaskButton.addEventListener("click", addTask);

document.addEventListener("DOMContentLoaded", () =>{
    loadTasks();
    renderTasks();
});

inputText.addEventListener('keydown', () => {
    if (event.key === 'Enter') {
        addTask();
    }
});