// Schalter Hell/Dunkel. Ohne Wahl folgt die Seite dem Gerät; die Wahl merkt sich der Browser.
document.querySelectorAll(".theme-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme
      || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
});
