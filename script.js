function createDiv(className) {
    const newDiv = document.createElement('div');
    newDiv.setAttribute('class', className);
    return newDiv;
}

function removeTask(newTaskDiv, taskId) {
    newTaskDiv.remove();
    tasks = tasks.filter(task => task.id !== taskId);
}

function modifyTaskStatus(buttonCheck, textDiv, taskId) {
    if (buttonCheck.innerHTML == '') {
        buttonCheck.innerHTML = '<img src="images/circle-check-solid-full.svg">';
        textDiv.style.textDecoration = 'line-through';
    } else {
        buttonCheck.innerHTML = '';
        textDiv.style.textDecoration = 'none';
    }   

    for (const task of tasks) {
        if (task.id == taskId) {
            task.completed = !task.completed;
            break;
        }
    }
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

        //create task div
        const newTaskDiv = createDiv('task');

        //create text div
        const textDiv = createDiv('task-text');

        //add the input task to div text
        textDiv.innerHTML = inputText.value;

        //create button check div
        const buttonCheck = createDiv('button-check');
        buttonCheck.addEventListener('click', () => {
            modifyTaskStatus(buttonCheck, textDiv, taskId);
        });

        //create button delete div
        const deleteTaskButton = createDiv('button-delete');
        deleteTaskButton.innerHTML = '<img src="images/trash-can-regular-full.svg">';
        deleteTaskButton.addEventListener('click', () => {
            removeTask(newTaskDiv, taskId);
        })

        //add all divs to div list
        newTaskDiv.append(buttonCheck);
        newTaskDiv.append(textDiv);
        newTaskDiv.append(deleteTaskButton)
        taskListDiv.append(newTaskDiv);

        //reset input field 
        inputText.value = '';
    }
}

let tasks = []
const submitTaskButton = document.getElementsByClassName('add-task-button')[0];
const inputText = document.getElementsByClassName('input-task-box')[0];
const taskListDiv = document.getElementsByClassName('list')[0];
submitTaskButton.addEventListener("click", addTask);