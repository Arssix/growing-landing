// Раздел «Услуги»: карточки создаются через DOM из data/services.json.

const servicesListEl = document.querySelector("#services-list");
let services = [];

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Кнопка связывает карточку с формой (см. form.js, initServiceOrder)
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("button", "button-outline", "service-order-btn");
    orderBtn.textContent = "Заказать";
    if (service.serviceKey) {
        orderBtn.dataset.service = service.serviceKey;
    }

    card.append(icon, number, title, description, orderBtn, arrow);
    return card;
}

function renderServices() {
    if (!servicesListEl) return;
    // replaceChildren очищает контейнер — при повторной загрузке дублей нет
    servicesListEl.replaceChildren(
        ...services.map((service, index) => createServiceCard(service, index))
    );
}

export function setServices(data) {
    if (!Array.isArray(data)) {
        throw new Error("services.json должен содержать массив");
    }
    services = data;
    renderServices();
}
