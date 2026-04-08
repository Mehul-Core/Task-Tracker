let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let tasks = [];

// click event
addBtn.addEventListener("click", addTask);

// add task function
function addTask() {
    let text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(text);
    taskInput.value = "";

    renderTasks();
}

// show tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = task;

        // click to delete task
        li.addEventListener("click", function () {
            tasks.splice(index, 1);
            renderTasks();
        });

        taskList.appendChild(li);
    });
}