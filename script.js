const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", function(e) {
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.classList.toggle("completed");
        saveTasks();
    }

    if (e.target.classList.contains("delete")) {
        e.target.parentElement.remove();
        saveTasks();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTaskElement(taskText);
    saveTasks();
    taskInput.value = "";
}

function createTaskElement(text, completed = false) {
    const li = document.createElement("li");

    if (completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span>${text}</span>
        <button class="delete">X</button>
    `;

    taskList.appendChild(li);
    toggleEmptyMessage();
}

function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    toggleEmptyMessage();
}

function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    storedTasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });

    toggleEmptyMessage();
}

function toggleEmptyMessage() {
    emptyMessage.style.display =
        taskList.children.length === 0 ? "block" : "none";
}
