(function initThemeToggle() {

  const body =
    document.body;

  const btn =
    document.querySelector(".theme");

  // Saved Theme
  let darkMode =
    localStorage.getItem("theme") === "dark";

  // Apply Theme
  function applyTheme() {

    if (darkMode) {

      body.classList.add("dark");

    } else {

      body.classList.remove("dark");

    }
  }

  // Toggle Theme
  btn.addEventListener("click", () => {

    darkMode = !darkMode;

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

    applyTheme();
  });

  // First Load
  applyTheme();

})();
function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`
  );

  var wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";

    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
    <p>${elem}</p>
    <input id=${idx} type="text" placeholder="..." value=${savedData}>
</div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      console.log("hello");
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}

dailyPlanner();