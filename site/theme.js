(() => {
  const THEME_KEY = "nojutsu-theme";
  const SEASON_KEY = "nojutsu-season";
  const MODES = ["system", "light", "dark"];
  const SEASON_CHOICES = ["auto", "christmas", "default"];

  function calendarSeason(now = new Date()) {
    const month = now.getMonth();
    const day = now.getDate();
    if (month === 11 || (month === 0 && day <= 6)) return "christmas";
    return "default";
  }

  function read(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* ignore */
    }
  }

  function resolvedThemeColor(season, mode) {
    const light =
      mode === "light" ||
      (mode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
    if (season === "christmas") return light ? "#b4232c" : "#1f6b45";
    return light ? "#e24b1a" : "#ff9a2e";
  }

  function apply() {
    const storedMode = read(THEME_KEY, read("kith-theme", "system"));
    const mode = MODES.includes(storedMode) ? storedMode : "system";
    const storedSeason = read(SEASON_KEY, "auto");
    const choice = SEASON_CHOICES.includes(storedSeason) ? storedSeason : "auto";
    const season = choice === "auto" ? calendarSeason() : choice;
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.setAttribute("data-season", season);
    root.setAttribute("data-season-choice", choice);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolvedThemeColor(season, mode));
    return { mode, choice, season };
  }

  function cycleMode() {
    const current = document.documentElement.getAttribute("data-theme") || "system";
    const next = MODES[(MODES.indexOf(current) + 1) % MODES.length];
    write(THEME_KEY, next);
    return apply();
  }

  function cycleSeason() {
    const current = document.documentElement.getAttribute("data-season-choice") || "auto";
    const next = SEASON_CHOICES[(SEASON_CHOICES.indexOf(current) + 1) % SEASON_CHOICES.length];
    write(SEASON_KEY, next);
    return apply();
  }

  window.NojutsuTheme = {
    calendarSeason,
    apply,
    cycleMode,
    cycleSeason,
  };

  apply();

  const scheme = window.matchMedia("(prefers-color-scheme: light)");
  const onScheme = () => apply();
  if (typeof scheme.addEventListener === "function") scheme.addEventListener("change", onScheme);
  else if (typeof scheme.addListener === "function") scheme.addListener(onScheme);
})();
