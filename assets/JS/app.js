const apiKey = "c40d2c79a75652fbbdde50c351b28b22";
const baseApiUrl = "https://api.openweathermap.org/data/2.5/weather";

const searchButton = document.querySelector(".search-button");
const form = document.querySelector(".search-form");
const input = document.querySelector(".search-input");
const message = document.querySelector(".message");
const weatherIcon = document.querySelector(".weather-icon");
const loader = document.querySelector(".loader");

let weatherLocation = document.querySelector(".weather-location");
let weatherTemp = document.querySelector(".weather-temp");
let weatherDescription = document.querySelector(".weather-description");
let detailValues = document.querySelectorAll(".detail-value");

const setLoading = () => {
  message.textContent = "Chargement...";
  searchButton.disabled = true;
  hideWeatherIcon();
  loader.style.display = "block";
};
const clearLoading = () => {
  message.textContent = "";
  searchButton.disabled = false;
  loader.style.display = "none";
};
const setMessage = (text) => {
  message.textContent = text;
};
const hideWeatherIcon = () => {
  weatherIcon.style.display = "none";
};
const showWeatherIcon = () => {
  weatherIcon.style.display = "block";
};

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  // Empêche le rechargement de la page quand on envoie le formulaire

  const city = input.value.trim();
  // Récupère ce que l’utilisateur a tapé

  if (city === "") {
    clearLoading();
    setMessage("Veuillez entrer une ville");
    hideWeatherIcon();
    return;
    // Si rien n’est tapé → on affiche un message et on ARRÊTE tout
  }

  const weatherApiUrl =
    baseApiUrl +
    "?q=" +
    encodeURIComponent(city) +
    "&appid=" +
    apiKey +
    "&units=metric&lang=fr";
  // Construit l’URL complète pour l’API OpenWeather

  // ===== DÉBUT UX LOADING =====
  setLoading();
  // On informe l’utilisateur + on bloque le bouton
  // ===========================

  try {
    const response = await fetch(weatherApiUrl);
    // Envoie la requête à l’API et ATTEND la réponse

    if (!response.ok) {
      // Si l’API répond mais avec une erreur

      if (response.status === 404) {
        clearLoading();
        setMessage("Ville introuvable.");
        hideWeatherIcon();
      } else if (response.status === 401) {
        clearLoading();
        setMessage("Clé API invalide.");
        hideWeatherIcon();
      } else {
        clearLoading();
        setMessage("Erreur serveur. Réessaie.");
        hideWeatherIcon();
      }

      searchButton.disabled = false;
      // IMPORTANT : on débloque le bouton AVANT de sortir

      return;
      // On ARRÊTE le submit ici
    }

    const data = await response.json();
    // Transforme la réponse en données exploitables

    // ===== AFFICHAGE DES DONNÉES =====
    weatherLocation.textContent = `${data.name}, ${data.sys.country}`;
    weatherTemp.textContent = Math.round(data.main.temp) + "°";
    weatherDescription.textContent = data.weather[0].description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    showWeatherIcon();

    detailValues[0].textContent = Math.round(data.main.feels_like) + "°";
    detailValues[1].textContent = data.main.humidity + "%";
    detailValues[2].textContent = Math.round(data.wind.speed * 3.6) + " km/h";

    // ================================

    message.textContent = "";
    // On enlève le message “Chargement…”

    searchButton.disabled = false;
    // On réactive le bouton

    input.value = "";
    // On vide le champ texte
  } catch (err) {
    // Si la requête plante (réseau, etc.)

    clearLoading();
    setMessage("Erreur réseau. Réessaie.");
    hideWeatherIcon();
    // Toujours réactiver le bouton
  }
});
