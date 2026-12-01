// Завдання 2: отримання поточної погоди через OpenWeatherMap API.

const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city");
const apiKeyInput = document.querySelector("#api-key");
const weatherButton = document.querySelector("#weather-button");
const weatherResult = document.querySelector("#weather-result");
const weatherStatus = document.querySelector("#weather-status");

function showMessage(container, message, className = "result-placeholder") {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = message;
  container.replaceChildren(paragraph);
}

function addWeatherValue(container, label, value) {
  const card = document.createElement("div");
  card.className = "weather-value";
  const title = document.createElement("span");
  title.className = "weather-value-label";
  title.textContent = label;
  const output = document.createElement("strong");
  output.className = "weather-value-number";
  output.textContent = value;
  card.append(title, output);
  container.appendChild(card);
}

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  const apiKey = apiKeyInput.value.trim();

  if (!city || !apiKey) {
    showMessage(weatherResult, "Заповніть назву міста та API-ключ.", "error-text");
    return;
  }

  // units=metric задає температуру в °C, lang=uk — український опис погоди.
  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", city);
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "uk");

  weatherButton.disabled = true;
  weatherButton.textContent = "Завантаження...";
  weatherStatus.textContent = "Надсилаємо запит до OpenWeatherMap...";
  showMessage(weatherResult, "Очікуємо відповідь сервера...");

  try {
    // Виконуємо HTTP-запит і читаємо тіло відповіді у форматі JSON.
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("API-ключ не прийнято. Перевірте його та стан активації в OpenWeatherMap.");
      }
      if (response.status === 404) {
        throw new Error("Місто не знайдено. Перевірте правильність його назви.");
      }
      throw new Error(data.message || "Не вдалося отримати дані про погоду.");
    }

    // Витягуємо потрібні параметри з JSON-відповіді.
    const temperature = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const windSpeed = Number(data.wind.speed).toFixed(1);
    const description = data.weather?.[0]?.description || "Погодні умови не вказані";
    const placeName = data.name || city;
    const country = data.sys?.country ? `, ${data.sys.country}` : "";

    const heading = document.createElement("h3");
    heading.textContent = `Погода: ${placeName}${country}`;
    const descriptionLine = document.createElement("p");
    descriptionLine.className = "weather-description";
    descriptionLine.textContent = description;
    const values = document.createElement("div");
    values.className = "weather-values";

    addWeatherValue(values, "Температура", `${temperature} °C`);
    addWeatherValue(values, "Вологість", `${humidity} %`);
    addWeatherValue(values, "Швидкість вітру", `${windSpeed} м/с`);

    weatherResult.replaceChildren(heading, descriptionLine, values);
    weatherStatus.textContent = "Погоду успішно отримано з OpenWeatherMap.";
  } catch (error) {
    showMessage(weatherResult, error.message, "error-text");
    weatherStatus.textContent = "Не вдалося отримати дані.";
  } finally {
    weatherButton.disabled = false;
    weatherButton.textContent = "Отримати погоду";
  }
});
