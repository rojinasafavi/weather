<div align="center">
  <h1>🌤️ WeatherApp</h1>
  <p>A beautiful, modern, and highly responsive weather application powered by the free Open-Meteo API.</p>
</div>

<div align="center">
  <img src="screenshot.png" alt="WeatherApp Preview" width="600"/>
</div>

---

## 📖 Overview

WeatherApp is a front-end web application that allows users to seamlessly check the real-time weather of any global city. It features an elegant glassmorphism user interface designed to provide an excellent user experience. 

The application utilizes Open-Meteo's geocoding and forecast APIs to convert city names into coordinates and fetch current meteorological conditions flawlessly.

## ✨ Key Features

- **Live Weather Updates**: Access accurate, up-to-the-minute weather metrics including temperature, humidity, and wind speed.
- **Dynamic Theming**: The application's UI background intelligently and beautifully adapts based on the current weather condition (e.g., changes to dark grey for thunderstorms, and cold blue for snow).
- **Premium Glassmorphism Style**: A polished, frosted-glass design language with subtle micro-animations for interactivity.
- **Lightning Fast Performance**: Built completely with Vanilla JavaScript, HTML5, and CSS3 - meaning zero lag and zero external framework bloat.
- **No API Keys Needed**: Robust integration with the Open-Meteo API works right out of the box.

## 🚀 Quick Start Guide

To test this project locally, clone the repository and serve it using a local HTTP server.

```bash
# Clone the repository
git clone https://github.com/rojinasafavi/weather.git

# Navigate into the project directory
cd weather

# Serve the files using Node.js (npx serve)...
npx serve

# ...or alternatively using Python 3
python -m http.server 8000
```
Then, open your browser and navigate to the localhost port displayed in your terminal.

## 🛠️ Technology Stack

- **HTML5**: Semantic web structure.
- **CSS3**: Variables (Custom Properties), Flexbox, Keyframe Animations, UI shadows, and backdrop filters for glassmorphism.
- **JavaScript (ES6+)**: `async`/`await`, Fetch API, event handling, and DOM manipulation.
- **FontAwesome**: Scalable vector icons for intuitive weather conditions.

## 📡 API Reference

This application uses the open-source [Open-Meteo API](https://open-meteo.com/):
- **[Geocoding API](https://open-meteo.com/en/docs/geocoding-api)**: Resolves user input (city names) to accurate geographical coordinates (latitude and longitude).
- **[Weather Forecast API](https://open-meteo.com/en/docs)**: Looks up current temperature, relative humidity, wind speed, and the WMO weather code for the resolved coordinates.

## 📄 License

This open-source project is available under the MIT License. Feel free to use and modify it for your own purposes!
