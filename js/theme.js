// Светлая / тёмная тема с сохранением выбора в localStorage.
import { KEYS, readText, writeText } from "./storage.js";

const themeBtn = document.querySelector("#theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);

    if (themeBtn) {
        themeBtn.textContent = isDark ? "☀" : "☾";
        themeBtn.setAttribute("aria-pressed", String(isDark));
        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
        );
    }
}

export function initTheme() {
    applyTheme(readText(KEYS.theme) === "dark");

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const isDark = !document.body.classList.contains("dark-theme");
            applyTheme(isDark);
            writeText(KEYS.theme, isDark ? "dark" : "light");
        });
    }
}
