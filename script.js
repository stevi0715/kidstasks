/* -------------------------
   DEFAULT TASKS
-------------------------- */

const defaultTasks = [
  "Brush Teeth",
  "Make Bed",
  "Open Curtains",
  "Clothes Putting Away",
  "Homework"
];

let tasks = [];
let editMode = false;

/* -------------------------
   NAVIGATION
-------------------------- */

function openTasks(kid) {
  localStorage.setItem("selectedKid", kid);
  window.location.href = "tasks.html";
}

function goHome() {
  window.location.href = "index.html";
}

/* -------------------------
   LOAD TASK PAGE
-------------------------- */

window.onload = function () {
  const body = document.getElementById("kidBody");
  if (!body) return; // index.html

  const kid = localStorage.getItem("selectedKid");

  tasks = JSON.parse(localStorage.getItem(kid + "-tasks")) || defaultTasks;

  if (tasks.length === 0) {
    tasks = [...defaultTasks];
    localStorage.setItem(kid + "-tasks", JSON.stringify(tasks));
  }

  if (kid === "child1") body.classList.add("child1-bg");
  if (kid === "child2") body.classList.add("child2-bg");

  document.getElementById("kidTitle").textContent =
    (kid === "child1" ? "Child 1" : "Child 2") + "'s Tasks";

  document.getElementById("kidName").textContent =
    (kid === "child1" ? "Child 1" : "Child 2");

  let saved = JSON.parse(localStorage.getItem(kid + "-progress"));
  if (!Array.isArray(saved) || saved.length !== tasks.length) {
    saved = Array(tasks.length).fill(false);
  }

  let tally = parseInt(localStorage.getItem(kid + "-total")) || 0;
  document.getElementById("totalTally").textContent =
    "Total completed: " + tally;

  buildTaskList(saved, tally);
};

/* -------------------------
   BUILD TASK LIST
-------------------------- */

function buildTaskList(saved, tally) {
  const kid = localStorage.getItem("selectedKid");
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    if (!editMode) {
      const label = document.createElement("label");
      label.textContent = task;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = saved[index];

      checkbox.addEventListener("change", () => {
        saved[index] = checkbox.checked;
        localStorage.setItem(kid + "-progress", JSON.stringify(saved));

        if (checkbox.checked) {
          tally++;
          localStorage.setItem(kid + "-total", tally);
        }

        document.getElementById("totalTally").textContent =
          "Total completed: " + tally;

        updateProgress(saved);
      });

      div.appendChild(label);
      div.appendChild(checkbox);

    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.value = task;
      input.className = "edit-input";

      input.addEventListener("change", () => {
        tasks[index] = input.value.trim();
        localStorage.setItem(kid + "-tasks", JSON.stringify(tasks));
      });

      const deleteBtn = document.createElement("span");
      deleteBtn.textContent = "❌";
      deleteBtn.className = "delete-icon";
      deleteBtn.onclick = () => deleteTask(index);

      div.appendChild(input);
      div.appendChild(deleteBtn);
    }

    taskList.appendChild(div);
  });

  updateProgress(saved);
}

/* -------------------------
   PROGRESS BAR
-------------------------- */

function updateProgress(saved) {
  const total = tasks.length;
  const completed = saved.filter(v => v).length;

  const percent = (completed / total) * 100;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("pointsText").textContent =
    `${completed} / ${total} tasks completed`;
}

/* -------------------------
   RESET TASKS
-------------------------- */

function resetTasks() {
  const kid = localStorage.getItem("selectedKid");

  let saved = Array(tasks.length).fill(false);
  localStorage.setItem(kid + "-progress", JSON.stringify(saved));

  document.querySelectorAll(".task input[type='checkbox']")
    .forEach(cb => cb.checked = false);

  updateProgress(saved);
}

/* -------------------------
   ADD TASK
-------------------------- */

function addTask() {
  const kid = localStorage.getItem("selectedKid");
  const input = document.getElementById("newTaskInput");
  const newTask = input.value.trim();

  if (newTask === "") return;

  tasks.push(newTask);
  localStorage.setItem(kid + "-tasks", JSON.stringify(tasks));

  let saved = Array(tasks.length).fill(false);
  localStorage.setItem(kid + "-progress", JSON.stringify(saved));

  location.reload();
}

/* -------------------------
   EDIT MODE TOGGLE
-------------------------- */

function toggleEditMode() {
  editMode = !editMode;
  const kid = localStorage.getItem("selectedKid");

  let saved = JSON.parse(localStorage.getItem(kid + "-progress")) || [];
  let tally = parseInt(localStorage.getItem(kid + "-total")) || 0;

  buildTaskList(saved, tally);
}

/* -------------------------
   DELETE TASK
-------------------------- */

function deleteTask(index) {
  const kid = localStorage.getItem("selectedKid");

  tasks.splice(index, 1);
  localStorage.setItem(kid + "-tasks", JSON.stringify(tasks));

  let saved = Array(tasks.length).fill(false);
  localStorage.setItem(kid + "-progress", JSON.stringify(saved));

  location.reload();
}
