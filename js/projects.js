// Раздел «Проекты»: данные из projects.json, поиск (debounce), фильтры,
// сортировка, «Показать ещё» и избранное. Все функции работают с одним state.
import { KEYS, readJSON, writeJSON } from "./storage.js";
import { debounce } from "./utils.js";

const PAGE_SIZE = 4;

// Единое состояние раздела. projects заполняется из data/projects.json.
export const state = {
    projects: [],
    category: "all",
    technology: "all",
    sortBy: "default",
    limit: PAGE_SIZE,
    query: "",
    favorites: [],
    onlyFavorites: false
};

const projectsListEl = document.querySelector("#projects-list");
const counterEl = document.querySelector("#count");
const emptyStateEl = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more");
const categoryButtons = document.querySelectorAll(".categories .category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");
const favoritesFilterBtn = document.querySelector("#favorites-filter");
const favoritesCountEl = document.querySelector("#favorites-count");

// ---------- Карточка проекта ----------
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;
    image.loading = "lazy";
    image.classList.add("project-card__image");

    const isFav = state.favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", isFav ? "Убрать из избранного" : "Добавить в избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    const body = document.createElement("div");
    body.classList.add("project-card__body");

    const top = document.createElement("div");
    top.classList.add("project-card__top");

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const meta = document.createElement("span");
    meta.classList.add("project-card__meta");
    meta.textContent = `★ ${project.rating} • ${project.year}`;

    top.appendChild(title);
    top.appendChild(meta);

    const description = document.createElement("p");
    description.classList.add("project-card__desc");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-card__techs");
    project.technologies.forEach((tech) => {
        const techSpan = document.createElement("span");
        techSpan.classList.add("tech-tag");
        techSpan.textContent = tech;
        technologies.appendChild(techSpan);
    });

    body.appendChild(top);
    body.appendChild(description);
    body.appendChild(technologies);

    card.appendChild(image);
    card.appendChild(heart);
    card.appendChild(body);
    return card;
}

function renderProjects(list, currentLimit) {
    if (!projectsListEl) return;
    projectsListEl.replaceChildren();
    list.slice(0, currentLimit).forEach((project) => {
        projectsListEl.appendChild(createProjectCard(project));
    });
}

// ---------- Поиск, фильтры, сортировка ----------
function searchProjects(list, searchQuery = "") {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((project) =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
    );
}

function filterProjects(list, selectedCategory = "all") {
    if (selectedCategory === "all") return list;
    return list.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(list, selectedTechnology = "all") {
    if (selectedTechnology === "all") return list;
    return list.filter((project) => project.technologies.includes(selectedTechnology));
}

function filterFavorites(list) {
    return state.onlyFavorites
        ? list.filter((project) => state.favorites.includes(project.id))
        : list;
}

function sortProjects(list, sortMode = "default") {
    const copied = [...list];
    switch (sortMode) {
        case "name-asc":
            copied.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            copied.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            copied.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            copied.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }
    return copied;
}

// ---------- Счётчик и пустое состояние ----------
function updateCounter(foundCount) {
    if (!counterEl) return;
    const shown = Math.min(foundCount, state.limit);
    counterEl.textContent =
        `Найдено: ${foundCount} из ${state.projects.length} (показано ${shown})`;
}

function updateEmptyState(list) {
    const isEmpty = list.length === 0;
    if (emptyStateEl) emptyStateEl.classList.toggle("hidden", !isEmpty);
    if (showMoreBtn) showMoreBtn.classList.toggle("hidden", isEmpty || state.limit >= list.length);
}

// Единая точка обновления: все фильтры применяются к одним и тем же данным.
export function updateProjects() {
    let result = searchProjects(state.projects, state.query);
    result = filterProjects(result, state.category);
    result = filterByTechnology(result, state.technology);
    result = filterFavorites(result);
    result = sortProjects(result, state.sortBy);

    renderProjects(result, state.limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// Вызывается после загрузки projects.json.
export function setProjects(data) {
    if (!Array.isArray(data)) {
        throw new Error("projects.json должен содержать массив");
    }
    state.projects = data;
    state.limit = PAGE_SIZE;
    updateProjects();
}

// ---------- Сохранение фильтров ----------
function saveFilters() {
    writeJSON(KEYS.filters, {
        category: state.category,
        technology: state.technology,
        sortBy: state.sortBy
    });
}

function loadFilters() {
    const saved = readJSON(KEYS.filters, {});
    const allowedCategories = ["all", "landing", "shop", "app"];
    const allowedTechs = ["all", "HTML", "CSS", "JavaScript", "React"];
    const allowedSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

    if (allowedCategories.includes(saved.category)) state.category = saved.category;
    if (allowedTechs.includes(saved.technology)) state.technology = saved.technology;
    if (allowedSorts.includes(saved.sortBy)) state.sortBy = saved.sortBy;

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === state.category);
    });
    if (techSelect) techSelect.value = state.technology;
    if (sortSelect) sortSelect.value = state.sortBy;
}

// ---------- Избранное ----------
function loadFavorites() {
    const saved = readJSON(KEYS.favorites, []);
    state.favorites = Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
}

function updateFavoritesCounter() {
    if (favoritesCountEl) favoritesCountEl.textContent = state.favorites.length;
}

function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((item) => item !== id);
    } else {
        state.favorites.push(id);
    }
    writeJSON(KEYS.favorites, state.favorites);
    updateFavoritesCounter();
    updateProjects();
}

// ---------- Подключение обработчиков (вызывается один раз) ----------
export function initProjects() {
    // Восстанавливаем настройки ДО первого рендера
    loadFavorites();
    loadFilters();
    updateFavoritesCounter();

    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            state.category = btn.dataset.category;
            state.limit = PAGE_SIZE;
            saveFilters();
            updateProjects();
        });
    });

    if (techSelect) {
        techSelect.addEventListener("change", () => {
            state.technology = techSelect.value;
            state.limit = PAGE_SIZE;
            saveFilters();
            updateProjects();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            state.sortBy = sortSelect.value;
            state.limit = PAGE_SIZE;
            saveFilters();
            updateProjects();
        });
    }

    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", () => {
            state.limit += PAGE_SIZE;
            updateProjects();
        });
    }

    if (favoritesFilterBtn) {
        favoritesFilterBtn.addEventListener("click", () => {
            state.onlyFavorites = !state.onlyFavorites;
            favoritesFilterBtn.classList.toggle("active", state.onlyFavorites);
            favoritesFilterBtn.setAttribute("aria-pressed", String(state.onlyFavorites));
            state.limit = PAGE_SIZE;
            updateProjects();
        });
    }

    // Поиск с debounce 300 мс: запрос обновляется сразу, перерисовка — после паузы
    const delayedUpdate = debounce(updateProjects, 300);
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            state.query = searchInput.value;
            state.limit = PAGE_SIZE;
            delayedUpdate();
        });
    }

    if (clearSearchBtn && searchInput) {
        clearSearchBtn.addEventListener("click", () => {
            searchInput.value = "";
            state.query = "";
            state.limit = PAGE_SIZE;
            updateProjects();
        });
    }
}
