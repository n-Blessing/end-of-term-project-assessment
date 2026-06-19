const $ = (id) => document.getElementById(id);
const form = $("form");
const city = $("city");
const message = $("message");

const codes = {
  0: ["Clear sky", "☀"],
  1: ["Partly cloudy", "⛅"],
  2: ["Partly cloudy", "⛅"],
  3: ["Partly cloudy", "⛅"],
  45: ["Foggy", "🌫"],
  48: ["Foggy", "🌫"],
  51: ["Drizzle", "🌦"],
  53: ["Drizzle", "🌦"],
  55: ["Drizzle", "🌦"],
  61: ["Rain", "🌧"],
  63: ["Rain", "🌧"],
  65: ["Rain", "🌧"],
  71: ["Snow", "❄"],
  73: ["Snow", "❄"],
  75: ["Snow", "❄"],
  80: ["Rain showers", "🌦"],
  81: ["Rain showers", "🌦"],
  82: ["Rain showers", "🌦"],
  95: ["Thunderstorm", "⛈"],
};

// Gets latitude, longitude, city name, and country for the searched city.
async function getCoordinates(name) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.results) throw new Error("City not found. Try another one.");
  return data.results[0];
}

// Fetches current weather and daily forecast data using city coordinates.
async function getWeather({ latitude, longitude }) {
  const current = "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,uv_index";
  const daily = "temperature_2m_max,temperature_2m_min,weather_code";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=${current}&daily=${daily}&timezone=auto`;
  const res = await fetch(url);
  return res.json();
}

// Converts an Open-Meteo WMO weather code into readable text and an icon.
function weatherText(code) {
  return codes[code] || ["Cloudy", "☁"];
}

// Updates the current weather section with place, temperature, summary, and stats.
function showToday(place, weather) {
  const now = weather.current;
  const [text, icon] = weatherText(now.weather_code);

  $("place").textContent = `${place.name}, ${place.country}`;
  $("summary").textContent = text;
  $("icon").textContent = icon;
  $("temp").textContent = `${Math.round(now.temperature_2m)}°C`;
  $("humidity").textContent = `${now.relative_humidity_2m}%`;
  $("wind").textContent = `${Math.round(now.wind_speed_10m)} km/h`;
  $("uv").textContent = now.uv_index.toFixed(1);
}

// Builds and displays the 5-day forecast cards from daily weather data.
function showForecast(days) {
  $("forecast").innerHTML = days.time.slice(0, 5).map((date, i) => {
    const [text, icon] = weatherText(days.weather_code[i]);
    const day = new Date(date).toLocaleDateString("en", { weekday: "long" });
    const high = Math.round(days.temperature_2m_max[i]);
    const low = Math.round(days.temperature_2m_min[i]);
    return `<article class="day"><b>${day}</b><span>${icon} ${text}</span><span>${high}°C / ${low}°C</span></article>`;
  }).join("");
}

// Handles the form search, loading message, API calls, rendering, and errors.
async function search(e) {
  e?.preventDefault();
  message.textContent = "Loading...";

  try {
    const place = await getCoordinates(city.value.trim() || "Kigali");
    const weather = await getWeather(place);
    showToday(place, weather);
    showForecast(weather.daily);
    message.textContent = "";
  } catch (err) {
    message.textContent = err.message;
  }
}

form.addEventListener("submit", search);
search();
