// Завдання 1: завантаження JSON-даних із файлів 1.txt та 2.txt.

const listLinks = document.querySelectorAll("[data-file]");
const resultBox = document.querySelector("#result");
const loadStatus = document.querySelector("#load-status");

async function loadList(fileName) {
  loadStatus.textContent = "Завантаження даних...";
  resultBox.replaceChildren();

  try {
    // Отримуємо вміст відповідного текстового файла.
    const response = await fetch(fileName);
    if (!response.ok) {
      throw new Error(`Не вдалося завантажити файл ${fileName}.`);
    }

    // Перетворюємо JSON-текст на масив JavaScript.
    const items = await response.json();
    if (!Array.isArray(items)) {
      throw new Error("У файлі очікувався JSON-масив.");
    }

    // Створюємо список і додаємо до нього отримані значення.
    const heading = document.createElement("h3");
    heading.textContent = fileName === "1.txt" ? "Мови програмування" : "Прізвища студентів";
    const list = document.createElement("ul");
    list.className = "result-list";

    items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = String(item);
      list.appendChild(listItem);
    });

    resultBox.append(heading, list);
    loadStatus.textContent = `Дані успішно завантажено з файла ${fileName}.`;
  } catch (error) {
    const errorMessage = document.createElement("p");
    errorMessage.className = "error-text";
    errorMessage.textContent = error.message;
    resultBox.appendChild(errorMessage);
    loadStatus.textContent = "Під час завантаження сталася помилка.";
  }
}

listLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    loadList(link.dataset.file);
  });
});
