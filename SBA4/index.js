const tasks = [];

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

function renderTask(task) {
    const listItem = document.createElement("li");
    listItem.textContent = `${task.taskName} | ${task.category} | ${task.deadline} | ${task.status}`;
    taskList.appendChild(listItem);
}

function addTask(task) {
    tasks.push(task);
    renderTask(task);
    console.log(tasks);
}





