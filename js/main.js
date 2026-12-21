// Точка входа. В HTML подключается только этот файл: <script type="module" src="./js/main.js">
// Остальные модули импортируются автоматически.
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProfile } from "./profile.js";
import { initProjects } from "./projects.js";
import { initReviews } from "./reviews.js";
import { initContent, reload } from "./content.js";
import { initBlog, loadBlog } from "./blog.js";
import { countVisit } from "./storage.js";

function showSessionVisits() {
    const visits = countVisit();
    const visitsEl = document.querySelector("#session-visits");
    if (visitsEl) {
        visitsEl.textContent = `Загрузок в этой вкладке: ${visits}`;
    }
}

async function init() {
    // 1. Один раз подключаем обработчики (повторная загрузка данных их не дублирует)
    initTheme();
    initFAQ();
    initForm();
    initProfile();
    initProjects(); // здесь же восстанавливаются фильтры и избранное — до первого рендера
    initReviews();
    initContent();
    initBlog();
    showSessionVisits();

    // 2. Локальные данные и Blog грузятся независимо: ошибка Blog не блокирует остальное
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
