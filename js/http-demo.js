// Учебный модуль (Задание 08): GET, POST, PUT, PATCH, DELETE к JSONPlaceholder.
// Не подключается к основному сайту — запускается кнопкой на странице http-demo.html.

const BASE = "https://jsonplaceholder.typicode.com/posts";
const HEADERS = { "Content-Type": "application/json" };
const POST = { title: "Demo", body: "Text", userId: 1 };

// Запрос с проверкой response.ok. Возвращает статус и данные,
// чтобы их можно было показать на странице и сверить с вкладкой Network.
async function call(method, url, body) {
    const options = { method };
    if (body) {
        options.headers = HEADERS;
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`${method} ${url} — HTTP ${response.status}`);
    }
    // DELETE и 204 могут вернуть пустое тело
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    return { method, status: response.status, data };
}

export async function demo(log = console.log) {
    const results = [];

    async function step(method, url, body) {
        const result = await call(method, url, body);
        results.push(result);
        log(`${result.method} → ${result.status}`, result.data);
    }

    await step("GET", BASE + "/1");
    await step("POST", BASE, POST);                       // 201 Created, новый id
    await step("PUT", BASE + "/1", { id: 1, ...POST });   // 200, полная замена
    await step("PATCH", BASE + "/1", { title: "New" });   // 200, частичное обновление
    await step("DELETE", BASE + "/1");                    // 200, удаление имитируется

    return results;
}
