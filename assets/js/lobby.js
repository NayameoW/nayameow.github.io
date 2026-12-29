(() => {
  const lobby = document.querySelector(".lobby");
  const clock = lobby.querySelector("[data-tokyo-time]");
  const tokyo = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" });
  const tick = () => {
    clock.textContent = tokyo.format(new Date());
    setTimeout(tick, 60000 - (Date.now() % 60000));
  };
  tick();

  const toggle = lobby.querySelector("[data-scene-toggle]");
  toggle.hidden = false;
  function setScenery(active) {
    lobby.classList.toggle("scenery", active);
    toggle.setAttribute("aria-pressed", String(active));
    toggle.title = active ? "Show interface (Esc)" : "Hide interface";
    toggle.querySelector("i").className = active ? "ti ti-arrows-minimize" : "ti ti-arrows-maximize";
  }
  toggle.addEventListener("click", () => setScenery(!lobby.classList.contains("scenery")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lobby.classList.contains("scenery")) setScenery(false);
  });
})();
