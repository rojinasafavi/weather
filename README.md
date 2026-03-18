# Live Weather Application

A beautiful, simple, and dynamic weather application that fetches real-time data using the Open-Meteo API.

## Features
- **Real-Time Search**: Get the current temperature, weather conditions, humidity, and wind speed for any city in the world.
- **Glassmorphic Design**: A premium, sleek UI with blur effects and semi-transparent backgrounds.
- **Dynamic Backgrounds**: The background gradient dynamically changes color themes based on the current weather condition (e.g., orange for clear skies, dark grey for thunderstorms, and cold blue for snow).
- **Lightweight**: Built with vanilla HTML, CSS, and JavaScript.

## Technologies Used
- HTML5
- CSS3 (Vanilla)
- JavaScript (ES6+ with async/await)
- FontAwesome Icons

## How to Run Locally
Since it is a purely frontend application, you can simply clone the repository and open `index.html` in your browser. Alternatively, run a local development server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

## API
This project uses the free [Open-Meteo API](https://open-meteo.com/) for geocoding and weather data retrieval. It requires no API key and provides accurate forecast details.

## Deployment
This project is configured to be easily deployed to GitHub Pages.
