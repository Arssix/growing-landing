// Форма заявки: валидация, маска телефона +996, черновик в localStorage,
// связка с карточками услуг и асинхронная отправка (имитация через Promise).
import { KEYS, readText, writeText, removeKey } from "./storage.js";

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const serviceSelect = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const agreementCheckbox = document.querySelector("#agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");
const messageCountEl = document.querySelector("#message-count");

const statusEl = document.querySelector("#form-status");
const spinnerEl = statusEl ? statusEl.querySelector(".spinner") : null;
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");
const servicesContainer = document.querySelector("#services-list");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

let sending = false;

// ---------- Валидация ----------
function showResult(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const val = nameInput.value.trim();
    if (val.length < 2 || val.length > 50) {
        return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!nameRe.test(val)) {
        return showResult(nameInput, nameError, "Допустимы только буквы, пробел и дефис");
    }
    return showResult(nameInput, nameError, "");
}

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email (например, student@example.com)");
}

function validatePhone() {
    const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
    if (!cleaned.startsWith("+996")) {
        return showResult(phoneInput, phoneError, "Номер должен начинаться с +996");
    }
    if (!phoneRe.test(cleaned)) {
        return showResult(phoneInput, phoneError, "Введите номер в формате +996 (700) 123-456");
    }
    return showResult(phoneInput, phoneError, "");
}

function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Пожалуйста, выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
}

function validateAgreement() {
    const valid = agreementCheckbox.checked;
    return showResult(agreementCheckbox, agreementError, valid ? "" : "Необходимо подтвердить согласие");
}

function resetPhoneState() {
    phoneError.textContent = "";
    phoneInput.classList.remove("invalid", "valid");
    phoneInput.removeAttribute("aria-invalid");
}

function clearValidation() {
    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementCheckbox].forEach((field) => {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreementError].forEach((err) => {
        err.textContent = "";
    });
}

// ---------- Маска телефона +996 (XXX) XXX-XXX ----------
function handlePhoneInput() {
    const trimmed = phoneInput.value.trim();

    if (trimmed === "") {
        phoneInput.value = "";
        resetPhoneState();
        return;
    }

    const plusPrefix = "+996".slice(0, Math.min(4, trimmed.length));
    if (!trimmed.startsWith(plusPrefix)) {
        showResult(phoneInput, phoneError, "Номер должен начинаться с +996");
        return;
    }

    // Пока набрано меньше 4 символов от "+996" — не мешаем вводу
    if (trimmed.length < 4) {
        resetPhoneState();
        return;
    }

    const digits = trimmed.slice(4).replace(/\D/g, "").slice(0, 9);
    let formatted = "+996";
    if (digits.length > 0) formatted += ` (${digits.slice(0, 3)}`;
    if (digits.length >= 3) formatted += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;
    phoneInput.value = formatted;

    if (digits.length === 9) {
        validatePhone();
    } else {
        resetPhoneState();
    }
}

// ---------- Черновик сообщения ----------
function updateMessageCounter() {
    if (messageCountEl) messageCountEl.textContent = messageInput.value.length;
}

function initDraft() {
    messageInput.value = readText(KEYS.draft);
    updateMessageCounter();

    messageInput.addEventListener("input", () => {
        writeText(KEYS.draft, messageInput.value);
        updateMessageCounter();
    });
}

// ---------- Связка карточек услуг с формой ----------
// Делегирование: карточки создаются динамически, поэтому слушаем контейнер.
function initServiceOrder() {
    if (!servicesContainer) return;

    servicesContainer.addEventListener("click", (event) => {
        const orderBtn = event.target.closest(".service-order-btn");
        if (!orderBtn) return;

        serviceSelect.value = orderBtn.dataset.service;
        validateService();

        const titleEl = orderBtn.closest(".service-card")?.querySelector("h3");
        const serviceLabel = titleEl
            ? titleEl.textContent.trim().toLowerCase()
            : orderBtn.dataset.service;

        messageInput.value = `Здравствуйте, хочу заказать ${serviceLabel}.`;
        messageInput.dispatchEvent(new Event("input"));
        validateMessage();

        contactForm.scrollIntoView({ behavior: "smooth" });
        nameInput.focus({ preventScroll: true });
    });
}

// ---------- Асинхронная отправка ----------
// Имитация запроса к серверу: настоящего backend нет.
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка успешно принята!");
            } else {
                reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }
        }, 2000);
    });
}

function setState(type, message = "") {
    if (!statusEl || !spinnerEl || !statusTextEl || !sendBtn) return;

    statusEl.classList.remove("loading", "success", "error");
    statusEl.classList.add(type);
    statusEl.hidden = false;
    spinnerEl.hidden = type !== "loading";
    statusTextEl.textContent = message;
    sendBtn.disabled = type === "loading";
}

async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
    ];
    if (!checks.every(Boolean)) return;

    // Данные собираем ДО очистки формы
    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы (локально):", data);

    sending = true;
    setState("loading", "Отправляем...");

    try {
        // ~70% успеха. Для проверки можно временно поставить true или false.
        const result = await sendForm(Math.random() > 0.3);
        contactForm.reset();
        clearValidation();
        updateMessageCounter();
        removeKey(KEYS.draft);
        setState("success", `Спасибо, ${data.name}! ${result}`);
    } catch (err) {
        // При ошибке черновик и введённые данные сохраняются
        setState("error", err.message);
    } finally {
        sending = false;
        if (sendBtn) sendBtn.disabled = false;
    }
}

// Вызывается один раз из main.js
export function initForm() {
    if (!contactForm) return;

    initDraft();
    initServiceOrder();

    phoneInput.addEventListener("input", handlePhoneInput);
    phoneInput.addEventListener("blur", () => {
        if (phoneInput.value.trim() !== "") validatePhone();
    });

    contactForm.addEventListener("submit", handleSubmit);
}
