// Учебный профиль разработчика (ЛР 8–9): приветствие, контакты, статистика, навыки.

const developer = {
    name: "Арсен",
    position: "JavaScript Developer",
    projectCount: 7,
    monthsLearning: 4,
    isAvailable: true,
    contacts: {
        email: "student@example.com",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

function setText(selector, text) {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
}

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-tag");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    if (!skillsList) return;
    skillsList.replaceChildren();
    skills.forEach((skill) => skillsList.appendChild(createSkillTag(skill)));
}

export function initProfile() {
    const availability = developer.isAvailable
        ? "Открыт к новым проектам"
        : "Сейчас не принимаю проекты";

    setText("#developer-name", "Привет! Я " + developer.name + " 👋");
    setText("#developer-position", developer.position);
    setText("#developer-city", "Город: " + developer.contacts.city);
    setText("#developer-email", "Email: " + developer.contacts.email);
    setText("#developer-availability", availability);
    setText("#hero-availability", availability);
    setText("#stat-projects", developer.projectCount);
    setText("#stat-experience", developer.monthsLearning);
    setText("#skills-count", developer.skills.length);
    renderSkills(developer.skills);
}
