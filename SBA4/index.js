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

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const task = {
        taskName: document.getElementById("task-name").value.trim(),
        category: document.getElementById("task-category").value.trim(),
        deadline: document.getElementById("task-deadline").value,
        status: document.getElementById("task-status").value,
    };

    addTask(task);
    taskForm.reset();
    document.getElementById("task-status").value = "In Progress";
});



