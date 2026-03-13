(function () {
  var storageKey = "drone-bassan-theme";
  var body = document.body;
  var toggle = document.querySelector("[data-theme-toggle]");

  function applyTheme(theme) {
    body.dataset.theme = theme;
  }

  var savedTheme = localStorage.getItem(storageKey);
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (!toggle) {
    return;
  }

  toggle.addEventListener("click", function () {
    var nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(storageKey, nextTheme);
  });
})();
