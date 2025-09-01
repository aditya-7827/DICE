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
function headerImgFunctionality() {
  const header1Date = document.getElementById("header1Date");
  const header1Time = document.getElementById("header1Time");

  function timeDate() {
    const totalDaysOfWeek = [
      "Sunday", "Monday", "Tuesday", "Wednesday",
      "Thursday", "Friday", "Saturday"
    ];
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const date = new Date();
    const dayOfWeek = totalDaysOfWeek[date.getDay()];
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const tarik = date.getDate();
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    header1Date.textContent = `${tarik} ${month}, ${year}`;

    // Convert to 12-hour format
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // Convert 0 to 12

    header1Time.textContent = `${dayOfWeek}, ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")} ${ampm}`;
  }

  timeDate(); // Run immediately once
  setInterval(timeDate, 1000); // Update every second
}

headerImgFunctionality();
