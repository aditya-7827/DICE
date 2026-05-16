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

function motivationalQuote() {
  var motivationQuoteContent = document.querySelector(".motivation-2 h1");
  var motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchQuote() {
    let response = await fetch(
      "https://quoteslate.vercel.app/api/quotes/random"
    );
    let data = await response.json();

    motivationQuoteContent.innerHTML = data.quote;
    motivationAuthor.innerHTML = data.author;
  }

  fetchQuote();
}

motivationalQuote();
