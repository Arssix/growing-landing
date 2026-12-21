// Аккордеон FAQ: один открытый вопрос, значки ＋/−, aria-атрибуты.

export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");
    const answers = document.querySelectorAll(".faq-answer");
    const items = document.querySelectorAll(".faq-item");

    // Связываем вопросы и ответы для доступности
    questions.forEach((question, i) => {
        const answerId = "faq-answer-" + (i + 1);
        if (answers[i]) answers[i].id = answerId;
        question.setAttribute("aria-expanded", "false");
        question.setAttribute("aria-controls", answerId);
        question.disabled = false;
    });

    questions.forEach((button) => {
        button.addEventListener("click", () => {
            const currentItem = button.closest(".faq-item");
            const isAlreadyOpen = currentItem.classList.contains("active");

            // Закрываем все пункты перед открытием нового
            items.forEach((item) => {
                item.classList.remove("active");
                const itemBtn = item.querySelector(".faq-question");
                const itemIcon = itemBtn.querySelector("span");
                itemBtn.setAttribute("aria-expanded", "false");
                if (itemIcon) itemIcon.textContent = "＋";
            });

            if (!isAlreadyOpen) {
                currentItem.classList.add("active");
                button.setAttribute("aria-expanded", "true");
                const icon = button.querySelector("span");
                if (icon) icon.textContent = "−";
            }
        });
    });
}
