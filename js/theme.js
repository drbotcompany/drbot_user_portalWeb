const themeButton = document.querySelector("#theme-toggle");

// Iconos en SVG de la luna y el sol para marcar todo claro y oscuro.
const THEME_ICONS = {
  light:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 13.2A8.6 8.6 0 0 1 10.8 3.5a8.6 8.6 0 1 0 9.7 9.7Z"/></svg>',
  dark:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
};

// Comprobar el estado del botón
if (themeButton) {
  // Comprobar el estado local salvado (Preferencias)
  const savedTheme = localStorage.getItem("drbot-theme");

  // Función para aplicar el tema
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#17211f" : "#f4f8f6");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute("aria-label", isDark ? "Activar modo claro" : "Activar modo oscuro");
    themeButton.querySelector(".theme-icon").innerHTML = isDark ? THEME_ICONS.dark : THEME_ICONS.light;
    themeButton.querySelector(".theme-label").textContent = isDark ? "Modo claro" : "Modo oscuro";
  }

  // Cuando aplica el tema cambia las preferencias del usuario para cuando vuelva a abrir la página
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  // Asignar el cambio de modo al botón correspondiente en el header de la página.
  themeButton.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("drbot-theme", nextTheme);
    applyTheme(nextTheme);
  });
}
