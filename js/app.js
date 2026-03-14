import { getTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./ui.js";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("taskCounter");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = getTasks();

function updateUI() {
  renderTasks(tasks, taskList);

  const remaining = tasks.filter((t) => !t.completed).length;
  counter.textContent = `Tasks remaining: ${remaining}`;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });

  taskInput.value = "";
  saveTasks(tasks);
  updateUI();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  const index = li.dataset.index;

  if (e.target.dataset.action === "toggle") {
    tasks[index].completed = !tasks[index].completed;
  }

  if (e.target.dataset.action === "delete") {
    tasks.splice(index, 1);
  }

  saveTasks(tasks);
  updateUI();
});

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks(tasks);
  updateUI();
});

updateUI();
