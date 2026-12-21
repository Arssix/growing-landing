// Раздел Blog: публикации, авторы и комментарии из JSONPlaceholder (REST API).
import { requestJSON } from "./api.js";
import { debounce, getInitial } from "./utils.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const statusEl = document.querySelector("#blog-status");
const retryBtn = document.querySelector("#blog-retry");
const countEl = document.querySelector("#blog-count");
const listEl = document.querySelector("#blog-list");
const moreWrapEl = document.querySelector("#blog-more-wrap");
const moreBtn = document.querySelector("#blog-more");

const state = {
    posts: [],
    users: [],
    query: "",
    authorId: "all",
    limit: PAGE_SIZE
};

let loading = false;
// Комментарии кешируются, а запросы по одному посту не дублируются
const commentsCache = new Map();
const commentsPending = new Set();

// ---------- Состояния раздела ----------
// state: "loading" | "error" | "empty" | "success"
function showBlogState(type, message = "") {
    const isSuccess = type === "success";

    statusEl.classList.remove("is-loading", "is-error", "is-empty");
    statusEl.hidden = isSuccess;
    retryBtn.hidden = type !== "error";
    listEl.hidden = type === "loading" || type === "error";

    if (type === "loading") {
        statusEl.classList.add("is-loading");
        statusEl.textContent = "Загружаем публикации...";
    } else if (type === "error") {
        statusEl.classList.add("is-error");
        statusEl.textContent = "Не удалось загрузить Blog: " + message;
        countEl.hidden = true;
        moreWrapEl.hidden = true;
    } else if (type === "empty") {
        statusEl.classList.add("is-empty");
        statusEl.textContent = message || "Публикации не найдены.";
    } else {
        statusEl.textContent = "";
    }
}

// ---------- Поиск и фильтрация ----------
function filterPosts(posts, query, authorId) {
    return posts.filter((post) =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

// ---------- Карточка публикации ----------
function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.classList.add("blog-card");

    const title = document.createElement("h3");
    title.classList.add("blog-card__title");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.classList.add("blog-card__text");
    body.textContent = post.body;

    const authorWrap = document.createElement("div");
    authorWrap.classList.add("blog-card__author");

    const avatar = document.createElement("span");
    avatar.classList.add("blog-card__avatar");
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = getInitial(author?.name);

    const name = document.createElement("span");
    name.textContent = author?.name ?? "Неизвестный автор";

    authorWrap.append(avatar, name);

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.classList.add("button", "button-outline", "blog-card__toggle");
    toggleBtn.textContent = "Читать подробнее";
    toggleBtn.setAttribute("aria-expanded", "false");

    const comments = document.createElement("div");
    comments.classList.add("blog-comments");
    comments.id = "comments-" + post.id;
    comments.hidden = true;
    toggleBtn.setAttribute("aria-controls", comments.id);

    toggleBtn.addEventListener("click", () => toggleComments(post.id, toggleBtn, comments));

    card.append(title, body, authorWrap, toggleBtn, comments);
    return card;
}

// ---------- Комментарии (связанный ресурс /posts/:id/comments) ----------
async function loadComments(postId) {
    return requestJSON(BASE_URL + "/posts/" + postId + "/comments");
}

function renderComments(container, comments) {
    container.replaceChildren();

    if (comments.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("blog-comments__note");
        empty.textContent = "Комментариев пока нет.";
        container.appendChild(empty);
        return;
    }

    comments.forEach((comment) => {
        const item = document.createElement("div");
        item.classList.add("blog-comment");

        const name = document.createElement("strong");
        name.textContent = comment.name;

        const text = document.createElement("p");
        text.textContent = comment.body;

        item.append(name, text);
        container.appendChild(item);
    });
}

function renderCommentsNote(container, message, withRetry, onRetry) {
    container.replaceChildren();

    const note = document.createElement("p");
    note.classList.add("blog-comments__note");
    note.textContent = message;
    container.appendChild(note);

    if (withRetry) {
        const retry = document.createElement("button");
        retry.type = "button";
        retry.classList.add("button", "button-outline", "blog-comments__retry");
        retry.textContent = "Повторить";
        retry.addEventListener("click", onRetry);
        container.appendChild(retry);
    }
}

async function fetchAndShowComments(postId, container) {
    // Параллельный запрос для той же публикации не запускаем
    if (commentsPending.has(postId)) return;
    commentsPending.add(postId);
    renderCommentsNote(container, "Загружаем комментарии...", false);

    try {
        const comments = await loadComments(postId);
        commentsCache.set(postId, comments);
        renderComments(container, comments);
    } catch (err) {
        // Ошибка комментариев не скрывает весь Blog — только эту область
        renderCommentsNote(
            container,
            "Не удалось загрузить комментарии: " + err.message,
            true,
            () => fetchAndShowComments(postId, container)
        );
    } finally {
        commentsPending.delete(postId);
    }
}

function toggleComments(postId, toggleBtn, container) {
    const willOpen = container.hidden;
    container.hidden = !willOpen;
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
    toggleBtn.textContent = willOpen ? "Скрыть комментарии" : "Читать подробнее";

    if (!willOpen) return;

    if (commentsCache.has(postId)) {
        renderComments(container, commentsCache.get(postId));
    } else {
        fetchAndShowComments(postId, container);
    }
}

// ---------- Рендер списка ----------
function renderBlog() {
    const filtered = filterPosts(state.posts, state.query, state.authorId);

    if (filtered.length === 0) {
        listEl.replaceChildren();
        countEl.hidden = true;
        moreWrapEl.hidden = true;
        showBlogState(
            "empty",
            state.posts.length === 0
                ? "Публикаций пока нет."
                : "Публикации не найдены. Измените запрос или автора."
        );
        return;
    }

    showBlogState("success");

    const visible = filtered.slice(0, state.limit);
    listEl.replaceChildren(
        ...visible.map((post) => {
            const author = state.users.find((user) => user.id === post.userId);
            return createBlogCard(post, author);
        })
    );

    countEl.hidden = false;
    countEl.textContent = `Найдено: ${filtered.length} (показано ${visible.length})`;
    moreWrapEl.hidden = state.limit >= filtered.length;
}

function fillAuthors() {
    const options = state.users.map((user) => {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;
        return option;
    });

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";

    authorSelect.replaceChildren(all, ...options);
    authorSelect.value = state.authorId;
}

// ---------- Загрузка ----------
export async function loadBlog() {
    if (loading) return;
    loading = true;
    retryBtn.disabled = true;

    try {
        showBlogState("loading");
        countEl.hidden = true;
        moreWrapEl.hidden = true;

        // Публикации и авторы загружаются параллельно
        const [posts, users] = await Promise.all([
            requestJSON(BASE_URL + "/posts"),
            requestJSON(BASE_URL + "/users")
        ]);

        if (!Array.isArray(posts) || !Array.isArray(users)) {
            throw new Error("неожиданный формат данных");
        }

        state.posts = posts;
        state.users = users;
        state.limit = PAGE_SIZE;
        fillAuthors();
        renderBlog();
    } catch (err) {
        console.error("Ошибка загрузки Blog:", err);
        showBlogState("error", err.message);
    } finally {
        loading = false;
        retryBtn.disabled = false;
    }
}

// Обработчики подключаются один раз
export function initBlog() {
    retryBtn.addEventListener("click", loadBlog);

    const delayedRender = debounce(renderBlog, 300);
    searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        state.limit = PAGE_SIZE;
        delayedRender();
    });

    authorSelect.addEventListener("change", () => {
        state.authorId = authorSelect.value;
        state.limit = PAGE_SIZE;
        renderBlog();
    });

    moreBtn.addEventListener("click", () => {
        state.limit += PAGE_SIZE;
        renderBlog();
    });
}
