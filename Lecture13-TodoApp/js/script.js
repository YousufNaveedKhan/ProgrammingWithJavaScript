let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("tasksList");
let clear = document.getElementById("clearAll");

let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
  taskList.innerHTML = "";

  allTasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
        <span style="text-decoration: ${task.completed ? "line-through" : "none"} ">${task.title}</span>
        <button onclick="completeTask(${index})">Mark as Done</button>
        <button onclick="deleteTask(${index})">Delete</button>
        `;

    taskList.appendChild(li);
  });
}

// addTask
function addTask() {
  let title = taskInput.value.trim();

  if (title === "") {
    alert("Please enter a task");
    return;
  }

  allTasks.push({
    title: title,
    completed: false,
  });

  saveTasks();

  taskInput.value = "";
}

function completeTask(index) {
  allTasks[index].completed = !allTasks[index].completed;

  saveTasks();
}

function deleteTask(index) {
  allTasks.splice(index, 1);

  saveTasks();
}

function clearAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    console.log("Task deleting...");
    localStorage.clear();
    console.log("All task deleted successfully!");

    displayTasks();
  }

  window.location.reload();
  
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(allTasks));

  displayTasks();
}

addBtn.addEventListener("click", addTask);
clear.addEventListener("click", clearAll);

displayTasks();
