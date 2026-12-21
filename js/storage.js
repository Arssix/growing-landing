// Работа с localStorage и sessionStorage.
// Все обращения обёрнуты в try/catch: хранилище может быть заблокировано
// настройками браузера, а JSON в нём — повреждён.

export const KEYS = {
    theme: "theme",
    filters: "filters",
    draft: "draft",
    favorites: "favorites",
    visits: "visits"
};

export function readText(key, fallback = "") {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

export function writeText(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // хранилище недоступно — сайт продолжает работать без сохранения
    }
}

export function removeKey(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        // игнорируем
    }
}

export function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function writeJSON(key, value) {
    writeText(key, JSON.stringify(value));
}

// Счётчик загрузок в текущей вкладке (sessionStorage).
export function countVisit() {
    try {
        const visits = Number(sessionStorage.getItem(KEYS.visits) ?? 0) + 1;
        sessionStorage.setItem(KEYS.visits, String(visits));
        return visits;
    } catch {
        return 1;
    }
}
