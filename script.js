document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("info-toggle");
  const panel = document.getElementById("info-panel");

  if (!button || !panel) return;

  button.addEventListener("click", () => {
    const isHidden = panel.hasAttribute("hidden");

    if (isHidden) {
      panel.removeAttribute("hidden");
      button.setAttribute("aria-expanded", "true");
    } else {
      panel.setAttribute("hidden", "");
      button.setAttribute("aria-expanded", "false");
    }
  });
});
