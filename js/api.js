// Работа с сетью: единая точка для всех fetch-запросов проекта.

// Универсальный запрос. fetch() не отклоняет Promise при HTTP-ошибках (404, 500),
// поэтому статус проверяем вручную через response.ok.
export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    // 204 No Content — тела нет, response.json() вызвал бы ошибку
    if (response.status === 204) {
        return null;
    }
    return response.json();
}

// Загрузка локального JSON-файла из папки data/.
// Путь относительный от index.html (документа), а не от этого файла.
export function loadJSON(file) {
    return requestJSON("./data/" + file);
}
