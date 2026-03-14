export function renderTasks(tasks, listElement) {
  listElement.innerHTML = "";

  if (tasks.length === 0) {
    listElement.innerHTML = "<p>No tasks yet</p>";
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
<span>${task.text}</span>
<div>
<button data-action="toggle">✔</button>
<button data-action="delete">X</button>
</div>
`;

    li.dataset.index = index;

    listElement.appendChild(li);
  });
}
