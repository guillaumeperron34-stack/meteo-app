const apiKey = "c40d2c79a75652fbbdde50c351b28b22";
const baseApiUrl = "https://api.openweathermap.org/data/2.5/weather";

const form = document.querySelector(".search-form");
const input = document.querySelector(".search-input");
const message = document.querySelector(".message");
let weatherLocation = document.querySelector(".weather-location");
let weatherTemp = document.querySelector(".weather-temp");
let weatherDescription = document.querySelector(".weather-description");
let detailValues = document.querySelectorAll(".detail-value");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const city = input.value.trim();

  if (city === "") {
    message.textContent = "Veuillez entrer une ville.";
    return;
  }

  let weatherApiUrl =
    baseApiUrl +
    "?q=" +
    encodeURIComponent(city) +
    "&appid=" +
    apiKey +
    "&units=metric&lang=fr";

  try {
    const response = await fetch(weatherApiUrl);

    if (!response.ok) {
      if (response.status === 404) {
        message.textContent = "Ville introuvable.";
      } else if (response.status === 401) {
        message.textContent = "Clé API invalide.";
      } else {
        message.textContent = "Erreur serveur. Réessaie.";
      }
      return;
    }

    const data = await response.json();
    weatherLocation.textContent = `${data.name}, ${data.sys.country}`;
    weatherTemp.textContent = Math.round(data.main.temp) + "°";
    weatherDescription.textContent = data.weather[0].description;
    detailValues[0].textContent = data.main.feels_like;
    detailValues[1].textContent = data.main.humidity;
    detailValues[2].textContent = Math.round(data.wind.speed * 3.6) + " km/h";

    message.textContent = "Recherche pour : " + city;
    input.value = "";
  } catch (err) {
    message.textContent = "Erreur réseau. Réessaie.";
  }
});
