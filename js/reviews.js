// Слайдер отзывов: данные из reviews.json, автосмена каждые 5 секунд,
// пауза при наведении, защита от дублирования таймеров.
import { getInitials } from "./utils.js";

const SLIDE_DELAY = 5000;

const sliderContainer = document.querySelector("#review-card");
const starsEl = document.querySelector("#review-card .review-stars");
const textEl = document.querySelector("#review-text");
const authorEl = document.querySelector("#review-author");
const roleEl = document.querySelector("#review-role");
const avatarEl = document.querySelector("#review-card .review-avatar");
const counterEl = document.querySelector("#review-counter");
const prevButton = document.querySelector("#prev-review");
const nextButton = document.querySelector("#next-review");

let reviews = [];
let currentIndex = 0;
let intervalId = null;

function renderSlide() {
    const review = reviews[currentIndex];
    if (!review) return;

    starsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    starsEl.setAttribute("aria-label", `Оценка: ${review.rating} из 5`);
    textEl.textContent = review.text;
    authorEl.textContent = review.author;
    roleEl.textContent = review.role;
    avatarEl.textContent = getInitials(review.author);

    const current = String(currentIndex + 1).padStart(2, "0");
    const total = String(reviews.length).padStart(2, "0");
    counterEl.textContent = `${current} / ${total}`;
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startSlider() {
    // Нет смысла листать пустой список или один отзыв; повторно не запускаем
    if (intervalId !== null || reviews.length < 2) return;
    intervalId = setInterval(nextSlide, SLIDE_DELAY);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

// Вызывается после загрузки reviews.json (в том числе при повторной загрузке)
export function setReviews(data) {
    if (!Array.isArray(data)) {
        throw new Error("reviews.json должен содержать массив");
    }
    stopSlider();
    reviews = data;
    currentIndex = 0;

    const canNavigate = reviews.length > 1;
    prevButton.disabled = !canNavigate;
    nextButton.disabled = !canNavigate;

    if (reviews.length > 0) {
        renderSlide();
        startSlider();
    }
}

// Обработчики подключаются один раз
export function initReviews() {
    prevButton.addEventListener("click", prevSlide);
    nextButton.addEventListener("click", nextSlide);

    sliderContainer.addEventListener("mouseenter", stopSlider);
    sliderContainer.addEventListener("mouseleave", startSlider);
}
