// Theme toggle (persisted) + active nav link highlight
(function () {
  const KEY = "ts-theme";
  const root = document.documentElement;
  const stored = localStorage.getItem(KEY);
  if (stored === "dark" || stored === "light") {
    root.setAttribute("data-theme", stored);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  } else {
    root.setAttribute("data-theme", "light");
  }
  function updateLabel() {
    const cur = root.getAttribute("data-theme");
    document.querySelectorAll("[data-theme-label]").forEach(el => {
      el.textContent = cur === "dark" ? "Dark" : "Light";
    });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-theme-toggle]");
    if (!t) return;
    e.preventDefault();
    const cur = root.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(KEY, next);
    updateLabel();
  });
  document.addEventListener("DOMContentLoaded", updateLabel);
})();
