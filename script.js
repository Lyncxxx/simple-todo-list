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
            const iconCheck = document.createElement('i');
            iconCheck.setAttribute('class', 'fa-solid fa-circle-check');
            iconCheck.style.color = '#22C55E';
            buttonCheck.append(iconCheck);
            textDiv.style.textDecoration = 'line-through';
        } else {
            const iconNotcheck = document.createElement('i');
            iconNotcheck.setAttribute('class', "fa-regular fa-circle");
            buttonCheck.append(iconNotcheck);
        }
        buttonCheck.addEventListener('click', () => {
            modifyTaskStatus(task.id);
        });

        //create button delete div
        const deleteTaskButton = createDiv('button-delete');    
        const deleteIcon = document.createElement('i');
        deleteIcon.setAttribute('class', "fa-regular fa-trash-can");
        deleteTaskButton.append(deleteIcon); 
        deleteTaskButton.addEventListener('click', () => {
            removeTask(task.id);
        })

        const wrapper = document.createElement('class');
        wrapper.setAttribute('class', 'wrapper');

        wrapper.append(buttonCheck);
        wrapper.append(textDiv);

        //add all divs to div list
        // newTaskDiv.append(buttonCheck);
        // newTaskDiv.append(textDiv);
        newTaskDiv.append(wrapper)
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

function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, 0);
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const timeString = `${hours}:${minutes}`

    const dateOfMonth = now.getDate();
    const dayIndex = now.getDay();
    const monthIndex = now.getMonth();
    const dateToString = `${days[dayIndex]}, ${months[monthIndex].substring(0, 3)} ${dateOfMonth}`
    
    document.getElementsByClassName('hour')[0].textContent = timeString;
    document.getElementsByClassName('date')[0].textContent = dateToString;
}

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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

// calls function to update clock every set time
updateClock();
setInterval(updateClock, 1000);

// modal variable
const resetTasksButton = document.getElementsByClassName('reset')[0];
const closeModalButton = document.getElementsByClassName('close-modal')[0];
const confirmResetButton = document.getElementsByClassName('confirm-reset')[0];
const modal = document.getElementById('modal');
const fade = document.getElementById('fade');

// function to change modal and background fade visibility
const toggleModal = () => {
    modal.classList.toggle("hide");
    fade.classList.toggle("hide");
}

// iterates trough modal elements and calls funtion to chose his visibility
[resetTasksButton, closeModalButton, confirmResetButton, fade].forEach((el) => {
    el.addEventListener("click", () => toggleModal());
});