(function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.querySelector(".theme");
  let darkMode = localStorage.getItem("theme") === "dark";

  function applyTheme() {
    if (darkMode) {
      root.style.setProperty("--pri", "#222222");
      root.style.setProperty("--sec", "#f5f5f5");
    } else {
      root.style.setProperty("--pri", "#F5F5F5");
      root.style.setProperty("--sec", "#444444");
    }
  }

  btn.addEventListener("click", () => {
    darkMode = !darkMode;
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    applyTheme();
  });

  applyTheme();
})();

function todoList() {
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is Empty");
  }

  function renderTask() {
    var allTask = document.querySelector(".allTask");

    var sum = "";

    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
           <div class="task1">
           <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
           <p>${elem.details}</p>
           </div>
        <button id=${idx}>Delete</button>
        </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskCheckbox.checked,
    });
    renderTask();

    taskCheckbox.checked = false;
    taskInput.value = "";
    taskDetailsInput.value = "";
  });
}

todoList();