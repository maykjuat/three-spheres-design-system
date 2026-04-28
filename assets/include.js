// Shared sidebar — Three Spheres Design System
window.__TS_SIDEBAR_HTML = `
<aside class="sidebar">
  <a href="index.html" class="sidebar__brand" aria-label="Three Spheres home">
    <img src="assets/logo/horizontal-color.png" alt="Three Spheres" style="height:28px;width:auto;max-width:100%;display:block;" />
  </a>
  <div class="sidebar__sub">Design System · v1.0</div>

  <nav class="nav-group" aria-label="Primary">
    <div class="nav-group__label">Get started</div>
    <a class="nav-link" href="index.html">Overview</a>
    <a class="nav-link" href="brand.html">Brand & Voice</a>
    <a class="nav-link" href="imagery.html">Photography & Graphics</a>
    <a class="nav-link" href="logo.html">Logo</a>
  </nav>

  <nav class="nav-group" aria-label="Foundations">
    <div class="nav-group__label">Foundations</div>
    <a class="nav-link" href="color.html">Color</a>
    <a class="nav-link" href="typography.html">Typography</a>
    <a class="nav-link" href="motion.html">Motion</a>
  </nav>

  <nav class="nav-group" aria-label="Components">
    <div class="nav-group__label">Components</div>
    <a class="nav-link" href="buttons.html">Buttons</a>
    <a class="nav-link" href="inputs.html">Form inputs</a>
    <a class="nav-link" href="navigation.html">Navigation</a>
    <a class="nav-link" href="tabs.html">Tabs</a>
    <a class="nav-link" href="cards.html">Cards</a>
    <a class="nav-link" href="badges.html">Badges</a>
  </nav>

  <div class="sidebar__foot">
    <span>v1.0.0</span>
    <button class="theme-toggle" data-theme-toggle aria-label="Toggle theme">
      <span class="theme-toggle__dot" aria-hidden="true"></span>
      <span data-theme-label>Light</span>
    </button>
  </div>
</aside>
`;

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[data-include="sidebar"]').forEach(el => {
    el.outerHTML = window.__TS_SIDEBAR_HTML;
  });
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-link").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === here) a.setAttribute("aria-current", "page");
  });
});
