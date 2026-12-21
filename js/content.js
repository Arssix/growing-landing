// Загрузка локальных данных (projects/services/reviews) и состояния интерфейса:
// Loading, Error, Empty, Success + кнопка «Повторить».
import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

// Для каждого раздела: статус, кнопка Retry и элементы с контентом,
// которые скрываются при Loading / Error / Empty.
const sections = {
    projects: {
        status: document.querySelector("#projects-status"),
        retry: document.querySelector("#projects-retry"),
        content: ["#projects-list", "#count", "#projects-more-wrap", "#empty-state"]
    },
    services: {
        status: document.querySelector("#services-status"),
        retry: document.querySelector("#services-retry"),
        content: ["#services-list"]
    },
    reviews: {
        status: document.querySelector("#reviews-status"),
        retry: document.querySelector("#reviews-retry"),
        content: ["#review-card", "#review-controls"]
    }
};

const emptyMessages = {
    projects: "Пока нет проектов.",
    services: "Пока нет услуг.",
    reviews: "Пока нет отзывов."
};

// Превращаем селекторы в элементы один раз
Object.values(sections).forEach((section) => {
    section.content = section.content
        .map((selector) => document.querySelector(selector))
        .filter(Boolean);
});

let loading = false;

// state: "loading" | "error" | "empty" | "success"
function showState(name, state, message = "") {
    const { status, retry, content } = sections[name];
    const isSuccess = state === "success";

    status.classList.remove("is-loading", "is-error", "is-empty");
    status.hidden = isSuccess;
    retry.hidden = state !== "error";
    content.forEach((element) => {
        element.hidden = !isSuccess;
    });

    if (state === "loading") {
        status.classList.add("is-loading");
        status.textContent = "Загрузка...";
    } else if (state === "error") {
        status.classList.add("is-error");
        status.textContent = "Ошибка загрузки: " + message;
    } else if (state === "empty") {
        status.classList.add("is-empty");
        status.textContent = emptyMessages[name];
    } else {
        status.textContent = "";
    }
}

function showAll(state, message) {
    Object.keys(sections).forEach((name) => showState(name, state, message));
}

// Подпись с именем файла помогает понять, какой именно JSON не загрузился
function load(file) {
    return loadJSON(file).catch((err) => {
        throw new Error(`${file} — ${err.message}`);
    });
}

// Все три файла загружаются параллельно
async function loadContent() {
    return Promise.all([
        load("projects.json"),
        load("services.json"),
        load("reviews.json")
    ]);
}

// Пустой массив — это не ошибка, а состояние Empty
function renderSection(name, data, setter) {
    setter(data);
    showState(name, data.length === 0 ? "empty" : "success");
}

function renderContent([projects, services, reviews]) {
    renderSection("projects", projects, setProjects);
    renderSection("services", services, setServices);
    renderSection("reviews", reviews, setReviews);
}

function setRetryDisabled(disabled) {
    Object.values(sections).forEach(({ retry }) => {
        retry.disabled = disabled;
    });
}

export async function reload() {
    if (loading) return; // повторный клик не создаёт второй запрос
    loading = true;
    setRetryDisabled(true);

    try {
        showAll("loading");
        const data = await loadContent();
        renderContent(data);
    } catch (err) {
        console.error("Ошибка загрузки данных:", err);
        showAll("error", err.message);
    } finally {
        loading = false;
        setRetryDisabled(false);
    }
}

// Один обработчик click на все кнопки «Повторить»; вызывается один раз
export function initContent() {
    Object.values(sections).forEach(({ retry }) => {
        retry.addEventListener("click", reload);
    });
}
