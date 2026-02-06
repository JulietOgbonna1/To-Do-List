const addTitle = document.getElementById('title');
const addDescription = document.getElementById('description');
const addButton = document.getElementById('addtask');
const taskContainer = document.querySelector('.taskcontainer');


addButton.addEventListener('click', () => {
    const titleText = addTitle.value;
    const descriptionText = addDescription.value;
    if (titleText !== '' && descriptionText !== '') {
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('tasks');
        taskDiv.innerHTML = `<button class="donebtn">Undone</button> <p><strong>${titleText.toUpperCase()}</strong>: ${descriptionText}</p> <button class="deletebtn">X</button>`;
        taskContainer.appendChild(taskDiv);
        addTitle.value = '';
        addDescription.value = '';
    }
    else {
    let errDiv = document.querySelector('.error-msg');

    if (!errDiv) {
        errDiv = document.createElement('p');
        errDiv.className = 'error-msg';
        errDiv.textContent = 'Fill the title and description to add a task.';
        errDiv.style.backgroundColor = 'red';
        errDiv.style.color = 'white';
        errDiv.style.padding = '10px';

        taskContainer.appendChild(errDiv);
    }
}

});


taskContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('donebtn')) {
        const taskDiv = e.target.parentElement;

        taskDiv.classList.toggle('completed');

        if (taskDiv.classList.contains('completed')) {
            e.target.textContent = 'Done';
        } else {
            e.target.textContent = 'Undone';
        }

    } else if (e.target.classList.contains('deletebtn')) {
        const taskDiv = e.target.parentElement;
        taskContainer.removeChild(taskDiv);
    }
    
});

function removeErrorMessage() {
    const errDiv = document.querySelector('.error-msg');
    if (errDiv) {
        taskContainer.removeChild(errDiv);
    }
}
addTitle.addEventListener('input', removeErrorMessage);
addDescription.addEventListener('input', removeErrorMessage);

function saveData() {
    localStorage.setItem('tasks', taskContainer.innerHTML);
}
function showTasks() {
    taskContainer.innerHTML = localStorage.getItem('tasks');
}
showTasks();
addEventListener('beforeunload', saveData);

