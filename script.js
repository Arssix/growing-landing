const developer = {
    name: "Арсен",
    position: "Frontend Developer",
    age: 17,
    projectCount: 6,
    monthsLearning: 2,
    isAvailable: true,
    contacts: {
        email: "student@example.com",
        phone: "+996 555 000 000",
        city: "Бишкек"
    }
};

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);
console.log("Проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);
console.log("Возраст:", developer.age);
console.log("Доступен:", developer.isAvailable);

// Текст в кавычках имеет тип string, числа — number,
// а true и false — значения типа boolean.
console.log("Тип name:", typeof developer.name);
console.log("Тип age:", typeof developer.age);
console.log("Тип projectCount:", typeof developer.projectCount);
console.log("Тип isAvailable:", typeof developer.isAvailable);

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

// 5. "name" — буквальное имя ключа. В developer[name] ключ берётся
// из значения переменной name.
const nnn = "name";
developer[nnn] = "Арсен";

// Проверяем результат
document.querySelector("#developer-name").textContent = "Привет! Я " + developer[nnn] + " 👋";
console.log("Имя через переменную:", developer[nnn]); // Выведет: Арсен [ИЗМЕНЕНО]
console.log("Имя через скобки напрямую:", developer["name"]); // Выведет: Арсен [ИЗМЕНЕНО]
console.log("Город через скобки:", developer["contacts"]["city"]);

// 6. Меняем свойства того же объекта.
console.log("Профессия до изменения:", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;

console.log("Профессия после изменения:", developer.position);
console.log("Проектов после изменения:", developer.projectCount);
console.log("Месяцев после изменения:", developer.monthsLearning);

// 7. Добавляем свойства на двух уровнях.
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);

// 8. in проверяет ключ в указанном объекте. Email находится внутри contacts.
console.log("Есть name:", "name" in developer);
console.log("Есть name через переменную:", nnn in developer);
console.log("Есть portfolioUrl:", "portfolioUrl" in developer);
console.log("Есть contacts:", "contacts" in developer);
console.log("Есть email в contacts:", "email" in developer.contacts);

// 9. Ключи остаются на месте даже со значениями undefined и null.
developer.middleName;
developer.contacts.telegram = null;

console.log("Есть middleName:", "middleName" in developer);
console.log("middleName === undefined:", developer.middleName === undefined);
console.log("Есть telegram:", "telegram" in developer.contacts);
console.log("telegram === null:", developer.contacts.telegram === null);

// 10. delete убирает свойство. Присваивание null оставляет ключ.
developer.tempNote = "Временная запись";
delete developer.tempNote;

console.log("Есть tempNote после удаления:", "tempNote" in developer);
console.log("Значение tempNote:", developer.tempNote);

// 11–13. Приветствие, профессия и контакты.
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// 14. В объекте эти значения — числа. textContent выводит их как текст.
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// 15. Выводим сообщение о доступности к новым проектам.
let availabilityMessage;

if (developer.isAvailable === true) {
    availabilityMessage = "Открыт к новым проектам";
} else {
    availabilityMessage = "Сейчас не принимаю проекты";
}

document.querySelector("#developer-availability").textContent = availabilityMessage;
document.querySelector("#hero-availability").textContent = availabilityMessage;

// Лабораторная №9. Задание 1.
// В ЛР8 скрипт уже заполнял приветствие, профессию, контакты, доступность,
// #stat-projects и #stat-experience. Навыки и карточки #services-list были
// статичными, а карточка #stat-skills показывала прочерк.

// Задания 2–5. Навыки, индексы, замена и длина массива.
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log("Навыки:", developer.skills);
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

const previousSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", previousSkill, "Стало:", developer.skills[2]);
developer.skills[2] = previousSkill;

const skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;

// Задания 6–7. push возвращает новую длину, pop — удалённое значение.
const newSkillCount = developer.skills.push("React");
console.log("Навыков после push:", newSkillCount);
console.log("Добавлен:", developer.skills[developer.skills.length - 1]);

const removedSkill = developer.skills.pop();
console.log("Удалён:", removedSkill);
skillsCount.textContent = developer.skills.length;

// Задания 8–9. Три способа обойти один и тот же массив.
for (let i = 0; i < developer.skills.length; i++) {
    console.log("for:", i, developer.skills[i]);
}

let skillIndex = 0;
while (skillIndex < developer.skills.length) {
    console.log("while:", developer.skills[skillIndex]);
    skillIndex++;
}

for (const skill of developer.skills) {
    console.log("for...of:", skill);
}

// Задание 10. Каждому навыку соответствует один span.
const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
    const badge = document.createElement("span");
    badge.textContent = developer.skills[i];
    skillsList.appendChild(badge);
}

// Задания 11–12. В HTML остаётся контейнер; данные берём из массива.
// [ИЗМЕНЕНО] Добавлено поле serviceKey для связи карточек услуг с формой
developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой.",
        serviceKey: "landing"
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
        serviceKey: "responsive"
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
        serviceKey: "interactive"
    }
];

console.log("Первая услуга:", developer.services[0].title);
console.log("Услуг до push:", developer.services.length);

// Задание 14. Добавляем четвёртую услугу до запуска цикла.
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
    serviceKey: "webapp" // [ИЗМЕНЕНО]
});
console.log("Услуг после push:", developer.services.length);

// Задание 13. Один проход цикла собирает одну карточку.
// [ИЗМЕНЕНО] Рендер услуг теперь выполняется через renderServices() в блоке ЛР №10, чтобы карточки создавались с кнопкой «Заказать»


//1 функция sayHello() выводит приветствие в консоль
console.log("-1 задание-");
function sayHello() {
    console.log("Привет! Growing landing!");
}
sayHello();
sayHello();

//2 выводим имя в консоль
console.log("-2 задание-");

function greet(name) {
    console.log("Привет, " + name + "!");}
greet("Алиса");
greet("Борис");


//3 функция calculateTotal() вычисляет общую стоимость
console.log("-3 задание-");

function calculateTotal(price, quantity){
    const total = price * quantity;
    return total;
}
const total = calculateTotal(500, 3);
console.log(calculateTotal(500, 3));

//4 функция calculateDiscount() вычисляет цену со скидкой
console.log("-4 задание-");

function calculateDiscount(price, discount) {
  const discountAmount = (price * discount) / 100;
  return price - discountAmount;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850


 //5 консоль выводит 10, но функция printnumber() не возвращает значение, поэтому в консоль выводится undefined.
 console.log("-5 задание-");

  function printnumber(){
    console.log(45);
  }
  
  function returnNumber(){
      return 20;}
      
      console.log(printnumber());
   console.log(returnNumber());

   //6 функция getdeveloperInfo() возвращает имя разработчика, но переменная info объявлена внутри функции и недоступна снаружи, поэтому попытка вывести info в консоль вызовет ошибку ReferenceError.

   console.log("-6 задание-");

    function getdeveloperInfo(){
        const info = developer.name;
        return info;
    }
    console.log(getdeveloperInfo());
    // console.log(info); //reference error

    //7 задание. Функция getprojectCount() возвращает количество проектов разработчика.
    console.log("-7 задание-");
    const getprojectCount = function() {
        return developer.projectCount;}
        console.log(getprojectCount());

        //8 задание. Функция getexperience() возвращает количество месяцев обучения разработчика.
        console.log("-8 задание-");
        const getexperience = () => developer.monthsLearning;
        console.log(getexperience());

        //9 задание. Три способа объявления функции, которые возвращают строку "JavaScript!".
        console.log("-9 задание-");
        function first(){
            return "JavaScript!";
        }
        const second = function(){

            return "JavaScript!";}

            const third = () => 
                  "JavaScript!"
    
            console.log(first(), second(), third());


    //10 задание. Функция showSkills() выводит каждый навык разработчика в консоль.
    console.log("-10 задание-");
    

    function showSkills(skills){
        for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
        }}
        showSkills(developer.skills);


    //11 задание. Функция createSkillTag() создаёт span с классом skill-tag и текстом навыка.
console.log("-11 задание-");

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-tag"); 
    tag.textContent = skill; // Устанавливаем текстовое содержимое тега
    return tag;
}
  //12 задание. Функция renderSkills() очищает контейнер #skills-list и добавляет в него span для каждого навыка.
  console.log("-12 задание-");
function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]); //что бы создать span с классом skill-tag и текстом навыка
        skillsList.appendChild(tag); 
    }
}

renderSkills(developer.skills);


//13 задание. Функция createServiceCard() создаёт карточку услуги с иконкой, номером, заголовком, описанием и стрелкой.
console.log("-13 задание-");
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

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("button", "button-outline", "service-order-btn");
    orderBtn.textContent = "Заказать";
    if (service.serviceKey) {
        orderBtn.dataset.service = service.serviceKey;
    }

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderBtn);
    card.appendChild(arrow);

    return card;
}

//14 задание. Функция renderServices() очищает контейнер #services-list и добавляет в него карточки услуг.
console.log("-14 задание-");
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) 
{
        const card = createServiceCard(services[i], i);

        servicesList.appendChild(card);
    }
}

renderServices(developer.services);


//15
console.log("-15 задание-");

developer.services[0].title = "Современные лендинги";
renderServices(developer.services);
renderSkills(developer.skills);



// 11 лабораторная работа
console.log("--11 лабораторная работа--");

//1 задание. Проверка исходной страницы.
console.log("-1 задание-");
console.log("Js подключен и работает корректно.");
console.log("Сайт открывается в браузере без ошибок.");

//2 задание. Находим кнопку темы и выводим его в консоль.
console.log("-2 задание-");
console.log("Кнопка темы:", document.querySelector("#theme-toggle"));
console.log("Кнопка темы не null, значит элемент найден и доступен для работы.");


//3 задание. Реакция на клик.
console.log("-3 задание-");

const themeToggleButton = document.querySelector("#theme-toggle");

/* [ИЗМЕНЕНО] Объединены обработчики клика, смены темы, иконки и aria-атрибутов
if (themeToggleButton) {
    themeToggleButton.addEventListener("click", function(event) {
        console.log("Кнопка темы была нажата.");
        console.log("Тип события:", event.type);
        console.log("Цель события:", event.target);

        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");
        themeToggleButton.textContent = isDark ? "☀" : "☾";
        console.log("Тема переключена. Текущая тема:", isDark ? "тёмная" : "светлая");

        themeToggleButton.setAttribute(
            "aria-label",
            isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
        );
        themeToggleButton.setAttribute("aria-pressed", String(isDark));
        console.log("aria-label обновлён:", themeToggleButton.getAttribute("aria-label"));
        console.log("aria-pressed обновлён:", themeToggleButton.getAttribute("aria-pressed"));
    });
}
*/


//Задание 06. Исследуем FAQ. Находим все вопросы и Цель: Найти все три вопроса.
console.log("-6 задание-");

const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Найдено вопросов:", faqQuestions.length);

const savedQuestions = [];

for (const question of faqQuestions) {
    const cleanText = question.textContent.trim();
    savedQuestions.push(cleanText);
    console.log("Вопрос:", cleanText);
}

console.log("Массив сохранённых вопросов:", savedQuestions);

// Задание 07. HTML FAQ и доступность
console.log("-7 задание-");
const faqAnswers = document.querySelectorAll(".faq-answer");

for (let i = 0; i < faqQuestions.length; i++) {
    const answerId = "faq-answer-" + (i + 1);
    faqAnswers[i].id = answerId;
    faqQuestions[i].setAttribute("aria-expanded", "false");
    faqQuestions[i].setAttribute("aria-controls", answerId);}

// Задания 08, 09 и 10. Аккордеон FAQ (открытие/закрытие, один открытый вопрос, значки и aria-expanded)
console.log("-8, 9, 10 задания-");
const faqItems = document.querySelectorAll(".faq-item");

for (const button of faqQuestions) {
    button.disabled = false;

    button.addEventListener("click", function() {
        const currentItem = button.closest(".faq-item");
        const isAlreadyOpen = currentItem.classList.contains("active");

        // Задание 09: закрываем все пункты перед открытием нового
        for (const item of faqItems) {
            item.classList.remove("active");
            const itemBtn = item.querySelector(".faq-question");
            const itemIcon = itemBtn.querySelector("span");

            itemBtn.setAttribute("aria-expanded", "false");
            if (itemIcon) itemIcon.textContent = "＋";
        }

        // Задания 08 и 10: если вопрос был закрыт — открываем его, меняем ＋ на − и aria-expanded на true
        if (!isAlreadyOpen) {
            currentItem.classList.add("active");
            button.setAttribute("aria-expanded", "true");
            const icon = button.querySelector("span");
            if (icon) icon.textContent = "−";
        }
    });
}


//Задание  11.Массив отзывов
console.log("-11 задание-");
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Отличная структура кода и понятная навигация. Видно, как проект растёт от лекции к лекции.»",
        author: "Тимур К.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Понравилась тёмная тема и плавная работа интерактивных элементов без лишних библиотек.»",
        author: "Елена С.",
        role: "Учебный отзыв (вымышленный)",
        rating: 4
    }
];

let currentIndex = 0;
console.log("Текущий отзыв (индекс 0):", reviews[currentIndex]);


// 12 задание. Функция renderSlide().
console.log("-12 задание-");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewTextEl = document.querySelector(".review-card blockquote");
const reviewAuthorEl = document.querySelector(".review-person strong");
const reviewCounterEl = document.querySelector(".review-controls > span");

function renderSlide() {
    const review = reviews[currentIndex];

    reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewTextEl.textContent = review.text;
    reviewAuthorEl.textContent = review.author;

    const currentFormatted = String(currentIndex + 1).padStart(2, "0");
    const totalFormatted = String(reviews.length).padStart(2, "0");
    reviewCounterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
}

// 13 задание. Функция nextSlide().
console.log("-13 задание-");
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// 14 задание. Функция prevSlide().
console.log("-14 задание-");
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// 15 задание. Подключение кнопок слайдера и финальное тестирование.
console.log("-15 задание-");
const sliderButtons = document.querySelectorAll(".review-controls button");
console.log("Найдено кнопок слайдера:", sliderButtons.length);

const prevButton = sliderButtons[0];
const nextButton = sliderButtons[1];

if (prevButton && nextButton) {
    prevButton.disabled = false;
    nextButton.disabled = false;

    prevButton.addEventListener("click", prevSlide);
    nextButton.addEventListener("click", nextSlide);
}

renderSlide();


// 12 лабораторная работа.
console.log("--12 лабораторная--")

// Задание 01. Массив projects (12 объектов: 4 landing, 4 shop, 4 app; React есть не во всех категориях)
console.log("-Задание 01-");
const projects = [
    {
        id: 1,
        title: "Growing Landing",
        description: "Адаптивный учебный лендинг с интерактивными компонентами на чистом JS.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "photo/grow.jpg"
    },
    {
        id: 2,
        title: "Travel Bishkek",
        description: "Промо-страница туристических маршрутов по горам Кыргызстана.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "photo/travelbish.jpg"
    },
    {
        id: 3,
        title: "Coffee House",
        description: "Лендинг кофейни с интерактивным меню и бронированием столика.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "photo/coffee.jpg"
    },
    {
        id: 4,
        title: "Fitness Club Pro",
        description: "Посадочная страница фитнес-студии с расписанием тренировок.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "photo/fitness.jpg"
    },
    {
        id: 5,
        title: "Smart Shop",
        description: "Интернет-магазин электроники с фильтрацией товаров и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "photo/smartshop.jpg"
    },
    {
        id: 6,
        title: "BookStore Online",
        description: "Онлайн-каталог книг с подборками по жанрам и рейтингом читателей.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "photo/bookstore.jpg"
    },
    {
        id: 7,
        title: "Sneaker Market",
        description: "Магазин спортивной обуви с выбором размеров и быстрым заказом.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2025,
        image: "photo/Sneaker.jpg"
    },
    {
        id: 8,
        title: "Organic Food",
        description: "Витрина фермерских продуктов с расчётом стоимости доставки.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "photo/Organic.jpg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Веб-приложение для планирования задач и отслеживания дедлайнов.",
        category: "app",
        technologies: ["JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "photo/task.jpg"
    },
    {
        id: 10,
        title: "Analytics Dashboard",
        description: "Панель аналитики продаж с динамическими графиками и отчётами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "photo/dashboard.jpg"
    },
    {
        id: 11,
        title: "Weather Tracker",
        description: "Приложение прогноза погоды с сохранением избранных городов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "photo/tracker.jpg"
    },
    {
        id: 12,
        title: "Budget Planner",
        description: "Калькулятор личных финансов и учёта ежедневных расходов.",
        category: "app",
        technologies: ["HTML", "JavaScript", "React"],
        rating: 3,
        year: 2023,
        image: "photo/planner.jpg"
    }
];

console.log("Всего проектов в массиве:", projects.length);
const consoletitle = projects
    .filter((project) => project.rating === 4)
    .map((project) => project.title);

console.log(consoletitle);


//4 задание. Название проектов - метод map() 
console.log("-4 задание-");
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);

//5 Задание. Проект по ID - метод find()
console.log("-5 задание-");
const foundproject = projects.find(project => project.id === 5);
if (foundproject) {
    console.log("Найден проект с ID 5:", foundproject.title);
}
const notFoundProject = projects.find(project => project.id === 67);
if (!notFoundProject) {
    console.log("Проект с ID 67 не найден. notFoundProject:", notFoundProject);
}

//6 задание. Проверка технологий - метод some() + includes()
console.log("-6 задание-");
const hasReactProject = projects.some(project => project.technologies.includes("React"));
console.log("Есть ли проект с React:", hasReactProject);
const haspythonProject = projects.some(project => project.technologies.includes("Python"));
console.log("Есть ли проект с Python:", haspythonProject);



// 7 задание. Создание карточки проекта (классы строго как в style.css)
console.log("-7 задание-");
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;
    image.classList.add("project-card__image");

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
    card.appendChild(body);

    return card;
}

// 8 задание. Динамический вывод проектов.
console.log("-8 задание-");
function renderProjects(list, currentLimit = 4) {
    const projectsList = document.querySelector("#projects-list");
    projectsList.textContent = "";

    const visibleProjects = list.slice(0, currentLimit);
    visibleProjects.forEach((project) => {
        const card = createProjectCard(project);
        projectsList.appendChild(card);
    });
}

// 9 задание. Фильтрация проектов по категории.
console.log("-9 задание-");
function filterProjects(list, selectedCategory = "all") {
    if (selectedCategory === "all") {
        return list;
    }
    return list.filter((project) => project.category === selectedCategory);
}

// 10 задание. Фильтрация проектов по технологии.
console.log("-10 задание-");
function filterByTechnology(list, selectedTechnology = "all") {
    if (selectedTechnology === "all") {
        return list;
    }
    return list.filter((project) => project.technologies.includes(selectedTechnology));
}

// 11 задание. Сортировка (копия через spread).
console.log("-11 задание-");
function sortProjects(list, sortMode = "default") {
    const copiedList = [...list];
    switch (sortMode) {
        case "name-asc":
            copiedList.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            copiedList.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            copiedList.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            copiedList.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }
    return copiedList;
}

// 12 задание. Счётчик найденных и отображаемых проектов.
console.log("-12 задание-");
function updateCounter(foundCount) {
    const counterEl = document.querySelector("#count");
    const showCount = Math.min(foundCount, limit);
    counterEl.textContent = `Найдено: ${foundCount} из ${projects.length} (показано ${showCount})`;
}
// 13 задание. Кнопка «Показать ещё».
console.log("-13 задание-");
function showMore() {
    limit += 4;
    updateProjects();
}

// Подключаем обработчики событий
const categoryButtons = document.querySelectorAll(".categories .category");
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        category = btn.dataset.category;
        limit = 4;
        updateProjects();
    });
});

// 14 задание. Empty State и видимость кнопки «Показать ещё».
console.log("-14 задание-");
function updateEmptyState(list) {
    const emptyStateEl = document.querySelector("#empty-state");
    const showMoreBtn = document.querySelector("#show-more");

    const isEmpty = list.length === 0;
    emptyStateEl.classList.toggle("hidden", !isEmpty);
    showMoreBtn.classList.toggle("hidden", isEmpty || limit >= list.length);
}

// 15 задание. Единое состояние и updateProjects().
console.log("-15 задание-");
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

const techSelect = document.querySelector("#tech");
techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

const sortSelect = document.querySelector("#sort");
sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

const showMoreBtn = document.querySelector("#show-more");
showMoreBtn.addEventListener("click", showMore);

// Начальный вызов при загрузке страницы
//updateProjects();

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №13
// ==========================================
console.log("=== ЛАБОРАТОРНАЯ РАБОТА №13 ===");

// Задания 03 и 04. Поиск по нескольким полям (title, description, technologies)
console.log("-Задания 03 и 04-");
function searchProjects(list, searchQuery = "") {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter((project) =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
    );
}

// Задание 05. Единое обновление проектов с учётом поиска query
console.log("-Задание 05-");
let query = "";

function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// Задание 02. Поле поиска и кнопка очистки
console.log("-Задание 02-");
const projectSearchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

// [ЛР14] Обработчик input поиска находится ниже (Задание 11, с debounce)

if (clearSearchBtn && projectSearchInput) {
    clearSearchBtn.addEventListener("click", () => {
        projectSearchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
    });
}

// Первоначальная отрисовка портфолио с учётом поиска
updateProjects();


// ФОРМА ОБРАТНОЙ СВЯЗИ И ВАЛИДАЦИЯ (Задания 06–14)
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

// Вспомогательная функция отображения ошибок и рамок
function showResult(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Регулярные выражения (Теория 02)
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;


// Задание 08. Валидация имени (2–50 символов, кириллица/латиница, пробел, дефис)
console.log("-Задание 08-");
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

// Задание 09. Валидация email
console.log("-Задание 09-");
function validateEmail() {
    const val = emailInput.value.trim();
    const valid = emailRe.test(val);
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email (например, student@example.com)");
}

// Задание 10. Валидация телефона (ввод вручную с +996 и 9 цифрами после кода)
console.log("-Задание 10-");
function validatePhone() {
    const raw = phoneInput.value.trim();
    const cleaned = raw.replace(/[\s()-]/g, "");

    if (!cleaned.startsWith("+996")) {
        return showResult(phoneInput, phoneError, "Номер должен начинаться с +996");
    }

    if (!phoneRe.test(cleaned)) {
        return showResult(phoneInput, phoneError, "Введите номер в формате +996 (700) 123-456");
    }

    return showResult(phoneInput, phoneError, "");
}

// Задание 11
console.log("-Задание 11-");
if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        const raw = phoneInput.value;
        const trimmed = raw.trim();

        if (trimmed === "") {
            phoneInput.value = "";
            phoneError.textContent = "";
            phoneInput.classList.remove("invalid", "valid");
            phoneInput.removeAttribute("aria-invalid");
            return;
        }

        // Если пользователь начал ввод не с +996 (или ещё только набирает первые символы не в виде +996)
        const plusPrefix = "+996".slice(0, Math.min(4, trimmed.length)); 
        const startsLike996 = trimmed.startsWith(plusPrefix);

        if (!startsLike996) {
            showResult(phoneInput, phoneError, "Номер должен начинаться с +996");
            return;
        }

        // Пока набрано меньше 4 символов из "+996" ("+", "+9", "+99") — не ломаем ручной ввод
        if (trimmed.length < 4) {
            phoneError.textContent = "";
            phoneInput.classList.remove("invalid", "valid");
            phoneInput.removeAttribute("aria-invalid");
            return;
        }

        // После "+996" берём только цифры (максимум 9) и форматируем в (XXX) XXX-XXX
        const afterCode = trimmed.slice(4);
        const digits = afterCode.replace(/\D/g, "").slice(0, 9);

        let formatted = "+996";
        if (digits.length > 0) formatted += ` (${digits.slice(0, 3)}`;
        if (digits.length >= 3) formatted += `) ${digits.slice(3, 6)}`;
        if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;

        phoneInput.value = formatted;

        if (digits.length === 9) {
            validatePhone();
        } else {
            phoneError.textContent = "";
            phoneInput.classList.remove("invalid", "valid");
            phoneInput.removeAttribute("aria-invalid");
        }
    });

    phoneInput.addEventListener("blur", () => {
        if (phoneInput.value.trim() !== "") {
            validatePhone();
        }
    });
}

function errorClearOrReset() {
    phoneError.textContent = "";
    phoneInput.classList.remove("invalid", "valid");
    phoneInput.removeAttribute("aria-invalid");
}

// Задание 12. Валидация услуги, сообщения, согласия и счётчик символов
console.log("-Задание 12-");
function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Пожалуйста, выберите услугу"); // [ИЗМЕНЕНО] Исправлена ошибка в сообщении об ошибке
}

function validateMessage() {
    const val = messageInput.value.trim();
    const valid = val.length >= 10 && val.length <= 500;
    return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
}

function validateAgreement() {
    const valid = agreementCheckbox.checked;
    return showResult(agreementCheckbox, agreementError, valid ? "" : "Необходимо подтвердить согласие");
}

// [ЛР14] Счётчик символов обновляется в Задании 05

// [ЛР14] Отправка формы реализована ниже (Задания 12–14), старый submit удалён

// Задание 14. Связь карточек услуг с формой
console.log("-Задание 14-");
const servicesContainer = document.querySelector("#services-list");
if (servicesContainer && serviceSelect && contactForm && nameInput) {
    servicesContainer.addEventListener("click", (event) => {
        const orderBtn = event.target.closest(".service-order-btn");
        if (!orderBtn) return;

        serviceSelect.value = orderBtn.dataset.service;
        validateService();

        const serviceCard = orderBtn.closest(".service-card");
        const serviceTitleEl = serviceCard ? serviceCard.querySelector("h3") : null;
        const serviceLabel = serviceTitleEl
            ? serviceTitleEl.textContent.trim().toLowerCase()
            : orderBtn.dataset.service;

        if (messageInput) {
            messageInput.value = `Здравствуйте, хочу заказать ${serviceLabel}.`;
            messageInput.dispatchEvent(new Event("input"));
            validateMessage();
        }

        contactForm.scrollIntoView({ behavior: "smooth" });
        nameInput.focus({ preventScroll: true });
    });
}

//--14 лабораторная работа--.

console.log("--14 лабораторная работа--");

// Задание 01. Работа с JSON.

console.log("-Задание 01-");

const jsonprojects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonprojects);
console.log("Тип jsonprojects:", typeof jsonprojects);
console.log("Количество проектов в исходном массиве:", projects.length);
console.log("Количество проектов в восстановленном массиве:", restoredProjects.length);


// Задание 02. Работа с localStorage.
console.log("-Задание 02-");
// Все методы (setItem, getItem, removeItem, key, length, clear) проверяются




// Задание 03. Сохранение темы.
console.log("-Задание 03-");
const THEME_KEY = "theme";
const themeBtn = document.querySelector("#theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);

    if (themeBtn) {
        themeBtn.textContent = isDark ? "☀" : "☾";
        themeBtn.setAttribute("aria-pressed", String(isDark));
        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
        );
    }
}

applyTheme(localStorage.getItem(THEME_KEY) === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark-theme");
        applyTheme(isDark);
        localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    });
}

// --- Задание 04. Сохранение и восстановление фильтров ---
console.log("-Задание 04-");
const FILTERS_KEY = "filters";

function saveFilters() {
    localStorage.setItem(FILTERS_KEY, JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

function loadFilters() {
    try {
        const saved = JSON.parse(localStorage.getItem(FILTERS_KEY) ?? "{}");
        const allowedCategories = ["all", "landing", "shop", "app"];
        const allowedTechs = ["all", "HTML", "CSS", "JavaScript", "React"];
        const allowedSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

        if (allowedCategories.includes(saved.category)) category = saved.category;
        if (allowedTechs.includes(saved.technology)) technology = saved.technology;
        if (allowedSorts.includes(saved.sortBy)) sortBy = saved.sortBy;
    } catch {
        // Если JSON повреждён, оставляем значения по умолчанию
    }

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    if (techSelect) techSelect.value = technology;
    if (sortSelect) sortSelect.value = sortBy;
}

// Сохраняем фильтры при каждом изменении
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", saveFilters);
});
if (techSelect) techSelect.addEventListener("change", saveFilters);
if (sortSelect) sortSelect.addEventListener("change", saveFilters);


// --- Задание 05. Сохранение черновика сообщения ---
console.log("-Задание 05-");
const DRAFT_KEY = "draft";

function updateMessageCounter() {
    if (messageInput && messageCountEl) {
        messageCountEl.textContent = messageInput.value.length;
    }
}

if (messageInput) {
    messageInput.value = localStorage.getItem(DRAFT_KEY) ?? "";
    updateMessageCounter();

    messageInput.addEventListener("input", () => {
        localStorage.setItem(DRAFT_KEY, messageInput.value);
        updateMessageCounter();
    });
}


// --- Задание 06. SessionStorage (счётчик загрузок вкладки) ---
console.log("-Задание 06-");
const visitsEl = document.querySelector("#session-visits");
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
if (visitsEl) {
    visitsEl.textContent = `Загрузок в этой вкладке: ${visits}`;
}
console.log("Посещений в текущей вкладке (sessionStorage):", visits);


// --- Задания 07 и 08. Избранные проекты и фильтрация ---
console.log("-Задания 07 и 08-");
const FAVORITES_KEY = "favorites";
let favorites = [];
try {
    favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]");
    if (!Array.isArray(favorites)) favorites = [];
} catch {
    favorites = [];
}

let onlyFavorites = false;
const favoritesFilterBtn = document.querySelector("#favorites-filter");
const favoritesCountEl = document.querySelector("#favorites-count");

function updateFavoritesCounter() {
    if (favoritesCountEl) {
        favoritesCountEl.textContent = favorites.length;
    }
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((p) => favorites.includes(p.id))
        : items;
}

if (favoritesFilterBtn) {
    favoritesFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favoritesFilterBtn.classList.toggle("active", onlyFavorites);
        favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
        limit = 4;
        updateProjects();
    });
}

// Переопределяем createProjectCard с добавлением кнопки-сердечка
createProjectCard = function(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;
    image.classList.add("project-card__image");

    const isFav = favorites.includes(project.id);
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
};

// Обновляем единый updateProjects с учётом фильтра избранного
updateProjects = function() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
};

// Восстанавливаем фильтры, счётчик избранного и перерисовываем проекты
loadFilters();
updateFavoritesCounter();
updateProjects();


// --- Задания 09 и 10. Автоматический слайдер с паузой при наведении ---
console.log("-Задания 09 и 10-");
const sliderContainer = document.querySelector("#review-card");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

if (sliderContainer) {
    sliderContainer.addEventListener("mouseenter", stopSlider);
    sliderContainer.addEventListener("mouseleave", startSlider);
}
startSlider();


// --- Задание 11. Debounce для поиска (300 мс) ---
console.log("-Задание 11-");
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

if (projectSearchInput) {
    projectSearchInput.addEventListener("input", () => {
        query = projectSearchInput.value;
        limit = 4;
        delayedUpdate();
    });
}


// --- Задание 12. Создание Promise ---
console.log("-Задание 12-");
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

// Тест сценариев в консоли (для скриншота по Заданию 12 можно раскомментировать):
// sendForm(true).then(console.log).catch(err => console.log(err.message)).finally(() => console.log("Завершено (true)"));
// sendForm(false).then(console.log).catch(err => console.log(err.message)).finally(() => console.log("Завершено (false)"));


// --- Задания 13 и 14. Асинхронная отправка формы и состояния UI ---
console.log("-Задания 13 и 14-");
const statusEl = document.querySelector("#form-status");
const spinnerEl = statusEl ? statusEl.querySelector(".spinner") : null;
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    if (!statusEl || !spinnerEl || !statusTextEl || !sendBtn) return;

    statusEl.classList.remove("loading", "success", "error");
    statusEl.classList.add(type);
    statusEl.hidden = false;
    spinnerEl.hidden = type !== "loading";
    statusTextEl.textContent = message;
    sendBtn.disabled = type === "loading";
}

function clearValidation() {
    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementCheckbox].forEach((field) => {
        if (!field) return;
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreementError].forEach((err) => {
        if (err) err.textContent = "";
    });
}

let sending = false;

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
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

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("Данные формы (локально):", data);

        sending = true;
        setState("loading", "Отправляем...");

        try {
            // 70% шанс успеха, 30% шанс ошибки (для теста можно временно поставить true или false)
            const result = await sendForm(Math.random() > 0.3);
            contactForm.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem(DRAFT_KEY);
            setState("success", `Спасибо, ${data.name}! ${result}`);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (sendBtn) sendBtn.disabled = false;
        }
    });
}