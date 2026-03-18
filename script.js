const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherCard = document.getElementById('weather-card');
const errorMessage = document.getElementById('error-message');
const loading = document.getElementById('loading');

// Display elements
const cityNameEl = document.getElementById('city-name');
const countryNameEl = document.getElementById('country-name');
const tempValueEl = document.getElementById('temp-value');
const weatherDescEl = document.getElementById('weather-desc');
const weatherIconEl = document.getElementById('weather-icon');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');

// Event Listeners
searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !== '') {
        getWeather(cityInput.value.trim());
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && cityInput.value.trim() !== '') {
        getWeather(cityInput.value.trim());
    }
});

// WMO Weather interpretation codes
const weatherCodes = {
    0: { desc: 'Clear sky', icon: 'fa-sun', color: '#f39c12' },
    1: { desc: 'Mainly clear', icon: 'fa-cloud-sun', color: '#f39c12' },
    2: { desc: 'Partly cloudy', icon: 'fa-cloud-sun', color: '#bdc3c7' },
    3: { desc: 'Overcast', icon: 'fa-cloud', color: '#95a5a6' },
    45: { desc: 'Fog', icon: 'fa-smog', color: '#95a5a6' },
    48: { desc: 'Depositing rime fog', icon: 'fa-smog', color: '#95a5a6' },
    51: { desc: 'Light drizzle', icon: 'fa-cloud-rain', color: '#3498db' },
    53: { desc: 'Moderate drizzle', icon: 'fa-cloud-rain', color: '#3498db' },
    55: { desc: 'Dense drizzle', icon: 'fa-cloud-showers-heavy', color: '#2980b9' },
    56: { desc: 'Light freezing drizzle', icon: 'fa-cloud-rain', color: '#00cec9' },
    57: { desc: 'Dense freezing drizzle', icon: 'fa-cloud-showers-heavy', color: '#00cec9' },
    61: { desc: 'Slight rain', icon: 'fa-cloud-rain', color: '#3498db' },
    63: { desc: 'Moderate rain', icon: 'fa-cloud-showers-heavy', color: '#2980b9' },
    65: { desc: 'Heavy rain', icon: 'fa-cloud-showers-heavy', color: '#2980b9' },
    66: { desc: 'Light freezing rain', icon: 'fa-cloud-rain', color: '#00cec9' },
    67: { desc: 'Heavy freezing rain', icon: 'fa-cloud-showers-heavy', color: '#00cec9' },
    71: { desc: 'Slight snow fall', icon: 'fa-snowflake', color: '#ecf0f1' },
    73: { desc: 'Moderate snow fall', icon: 'fa-snowflake', color: '#ecf0f1' },
    75: { desc: 'Heavy snow fall', icon: 'fa-snowflake', color: '#ecf0f1' },
    77: { desc: 'Snow grains', icon: 'fa-snowflake', color: '#ecf0f1' },
    80: { desc: 'Slight rain showers', icon: 'fa-cloud-showers-heavy', color: '#3498db' },
    81: { desc: 'Moderate rain showers', icon: 'fa-cloud-showers-water', color: '#2980b9' },
    82: { desc: 'Violent rain showers', icon: 'fa-cloud-showers-water', color: '#2980b9' },
    85: { desc: 'Slight snow showers', icon: 'fa-snowflake', color: '#ecf0f1' },
    86: { desc: 'Heavy snow showers', icon: 'fa-snowflake', color: '#ecf0f1' },
    95: { desc: 'Thunderstorm', icon: 'fa-cloud-bolt', color: '#8e44ad' },
    96: { desc: 'Thunderstorm with slight hail', icon: 'fa-cloud-bolt', color: '#8e44ad' },
    99: { desc: 'Thunderstorm with heavy hail', icon: 'fa-cloud-bolt', color: '#8e44ad' }
};

// Main fetch function
async function getWeather(city) {
    // Hide components during loading
    weatherCard.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loading.classList.remove('hidden');

    try {
        // Step 1: Geocoding (Convert city name to coordinates)
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        
        if (!geoResponse.ok) {
            throw new Error('Network response was not ok');
        }

        const geoData = await geoResponse.json();
        
        // If city not found
        if (!geoData.results || geoData.results.length === 0) {
            showError();
            return;
        }

        const location = geoData.results[0];
        const lat = location.latitude;
        const lon = location.longitude;
        const name = location.name;
        const country = location.country;

        // Step 2: Fetch Weather Data using coordinates
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);
        
        if (!weatherResponse.ok) {
            throw new Error('Network response was not ok');
        }

        const weatherData = await weatherResponse.json();
        
        updateUI(name, country, weatherData.current);
    } catch (error) {
        console.error('Error fetching data:', error);
        showError();
    }
}

function updateUI(city, country, currentWeather) {
    // Hide loading
    loading.classList.add('hidden');
    
    // Update text content
    cityNameEl.textContent = city;
    countryNameEl.textContent = country || '';
    
    // Round temperature
    tempValueEl.textContent = Math.round(currentWeather.temperature_2m);
    
    // Default to unknown if code is not found somehow
    const code = currentWeather.weather_code;
    const weatherInfo = weatherCodes[code] || { desc: 'Unknown', icon: 'fa-cloud', color: '#95a5a6' };
    
    weatherDescEl.textContent = weatherInfo.desc;
    weatherDescEl.style.color = weatherInfo.color;
    
    // Update icon
    weatherIconEl.innerHTML = `<i class="fa-solid ${weatherInfo.icon}"></i>`;
    weatherIconEl.style.color = weatherInfo.color;
    
    // Other details
    humidityEl.textContent = currentWeather.relative_humidity_2m;
    windSpeedEl.textContent = currentWeather.wind_speed_10m;

    // Change background slightly based on weather (Clear/Cloudy/Rainy)
    updateBackground(code);

    // Show card
    weatherCard.classList.remove('hidden');
}

function updateBackground(code) {
    const body = document.body;
    
    if (code <= 1) {
        // Clear sky
        body.style.background = 'linear-gradient(135deg, #FFB75E, #ED8F03)';
    } else if (code <= 3 || code === 45 || code === 48) {
        // Clouds/Fog
        body.style.background = 'linear-gradient(135deg, #757F9A, #D7DDE8)';
    } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
        // Rain
        body.style.background = 'linear-gradient(135deg, #373B44, #4286f4)';
    } else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
        // Snow
        body.style.background = 'linear-gradient(135deg, #E0EAFC, #CFDEF3)';
        body.style.color = '#333';
    } else if (code >= 95) {
        // Thunderstorm
        body.style.background = 'linear-gradient(135deg, #141E30, #243B55)';
        document.querySelector('header').style.color = '#eee';
    } else {
        // Default
        body.style.background = 'linear-gradient(135deg, #4facfe, #00f2fe)';
    }
    
    body.style.backgroundSize = '400% 400%';
}

function showError() {
    loading.classList.add('hidden');
    weatherCard.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}
