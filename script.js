function createDiv(className) {
    const newDiv = document.createElement('div');
    newDiv.setAttribute('class', className);
    return newDiv;
}

function addTask() {
    if (inputText.value.trim() === '') {
        alert('Please type your todo')
    } else {
        //create task div
        const newTaskDiv = createDiv('task');

        //create text div
        const textDiv = createDiv('task-text');

        //add the input task to div text
        textDiv.innerHTML = inputText.value;

        //create button check div
        const buttonCheck = createDiv('button-check');
        buttonCheck.addEventListener('click', () => {
            if (buttonCheck.innerHTML == '') {
                buttonCheck.innerHTML = '<img src="images/circle-check-solid-full.svg">';
                
                textDiv.style.textDecoration = 'line-through';
            } else {
                buttonCheck.innerHTML = '';
                textDiv.style.textDecoration = 'none';
            }   
        });

        //create button delete div
        const deleteTaskButton = createDiv('button-delete');
        deleteTaskButton.innerHTML = '<img src="images/trash-can-regular-full.svg">';
        deleteTaskButton.addEventListener('click', () => {
            newTaskDiv.remove();
        })

        //add all divs to div list
        newTaskDiv.append(buttonCheck);
        newTaskDiv.append(textDiv);
        newTaskDiv.append(deleteTaskButton)
        taskList.append(newTaskDiv);

        //reset input field 
        inputText.value = '';
    }
}

const submitTaskButton = document.getElementsByClassName('add-task-button')[0];
const inputText = document.getElementsByClassName('input-task-box')[0];
const taskList = document.getElementsByClassName('list')[0];
submitTaskButton.addEventListener("click", addTask);