# End of Term Project Assessment

A responsive weather app built with HTML, CSS, and JavaScript. The app lets a user search for a city, fetches location data from Open-Meteo's geocoding API, then displays current weather conditions and a 5-day forecast.

## Features

- Search weather by city name
- Default city set to Kigali
- Current temperature, humidity, wind speed, and UV index
- 5-day forecast with daily highs and lows
- Responsive layout for mobile screens
- Error message when a city cannot be found

## Technologies

- HTML
- CSS
- JavaScript
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API

## Project Structure

```text
.
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How to Run

Open `index.html` in a browser, or serve the folder with any static web server.

The app requires an internet connection because it fetches live weather data from Open-Meteo.

## How It Works

1. The user enters a city name and submits the form.
2. `script.js` calls the Open-Meteo geocoding API to find the city's latitude and longitude.
3. The weather forecast API uses those coordinates to return current and daily weather data.
4. The page updates the current weather card, stats, and 5-day forecast list.
5. If the city is not found, the app displays an error message.
