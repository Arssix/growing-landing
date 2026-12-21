// Небольшие общие помощники.

// Откладывает вызов fn, пока пользователь не сделает паузу в delay мс.
export function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

// Первая буква имени для аватара: "Leanne Graham" -> "L".
export function getInitial(name) {
    const text = String(name ?? "").trim();
    return text ? text[0].toUpperCase() : "?";
}

// Инициалы из двух слов: "Алина М." -> "АМ".
export function getInitials(name) {
    const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => word[0].toUpperCase()).join("") || "?";
}
