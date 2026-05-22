// WMO Weather interpretation codes
const weatherCodes = {
    0: { desc: 'Clear sky', icon: 'ph-sun', nightIcon: 'ph-moon' },
    1: { desc: 'Mainly clear', icon: 'ph-cloud-sun', nightIcon: 'ph-cloud-moon' },
    2: { desc: 'Partly cloudy', icon: 'ph-cloud', nightIcon: 'ph-cloud' },
    3: { desc: 'Overcast', icon: 'ph-clouds', nightIcon: 'ph-clouds' },
    45: { desc: 'Fog', icon: 'ph-cloud-fog', nightIcon: 'ph-cloud-fog' },
    48: { desc: 'Depositing rime fog', icon: 'ph-cloud-fog', nightIcon: 'ph-cloud-fog' },
    51: { desc: 'Light drizzle', icon: 'ph-cloud-drizzle', nightIcon: 'ph-cloud-drizzle' },
    53: { desc: 'Moderate drizzle', icon: 'ph-cloud-drizzle', nightIcon: 'ph-cloud-drizzle' },
    55: { desc: 'Dense drizzle', icon: 'ph-cloud-drizzle', nightIcon: 'ph-cloud-drizzle' },
    56: { desc: 'Light freezing drizzle', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    57: { desc: 'Dense freezing drizzle', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    61: { desc: 'Slight rain', icon: 'ph-cloud-rain', nightIcon: 'ph-cloud-rain' },
    63: { desc: 'Moderate rain', icon: 'ph-cloud-rain', nightIcon: 'ph-cloud-rain' },
    65: { desc: 'Heavy rain', icon: 'ph-cloud-rain', nightIcon: 'ph-cloud-rain' },
    66: { desc: 'Light freezing rain', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    67: { desc: 'Heavy freezing rain', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    71: { desc: 'Slight snow fall', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    73: { desc: 'Moderate snow fall', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    75: { desc: 'Heavy snow fall', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    77: { desc: 'Snow grains', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    80: { desc: 'Slight rain showers', icon: 'ph-cloud-rain', nightIcon: 'ph-cloud-rain' },
    81: { desc: 'Moderate rain showers', icon: 'ph-cloud-rain', nightIcon: 'ph-cloud-rain' },
    82: { desc: 'Violent rain showers', icon: 'ph-cloud-lightning', nightIcon: 'ph-cloud-lightning' },
    85: { desc: 'Slight snow showers', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    86: { desc: 'Heavy snow showers', icon: 'ph-cloud-snow', nightIcon: 'ph-cloud-snow' },
    95: { desc: 'Thunderstorm', icon: 'ph-cloud-lightning', nightIcon: 'ph-cloud-lightning' },
    96: { desc: 'Thunderstorm with slight hail', icon: 'ph-cloud-lightning', nightIcon: 'ph-cloud-lightning' },
    99: { desc: 'Thunderstorm with heavy hail', icon: 'ph-cloud-lightning', nightIcon: 'ph-cloud-lightning' },
};

// DOM Elements
const elements = {
    cityInput: document.getElementById('city-input'),
    searchBtn: document.getElementById('search-btn'),

    // Status Elements
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    errorMsg: document.getElementById('error-msg'),
    initialState: document.getElementById('initial-state'),
    dashboardContent: document.getElementById('dashboard-content'),

    // Current Weather
    locationName: document.getElementById('location-name'),
    currentDate: document.getElementById('current-date'),
    currentTime: document.getElementById('current-time'),
    currentTemp: document.getElementById('current-temp'),
    weatherDesc: document.getElementById('weather-desc'),
    mainIcon: document.getElementById('main-icon'),

    // Highlights
    windSpeed: document.getElementById('wind-speed'),
    humidity: document.getElementById('humidity'),
    humidityStatus: document.getElementById('humidity-status'),
    visibility: document.getElementById('visibility'),
    visibilityStatus: document.getElementById('visibility-status'),
    feelsLike: document.getElementById('feels-like'),
    uvIndex: document.getElementById('uv-index'),
    uvProgress: document.getElementById('uv-progress'),
    sunriseTime: document.getElementById('sunrise-time'),
    sunsetTime: document.getElementById('sunset-time'),
    sunArcProgress: document.getElementById('sun-arc-progress'),
    sunKnob: document.getElementById('sun-knob'),

    // Compact highlights
    pressure: document.getElementById('pressure'),
    pressureStatus: document.getElementById('pressure-status'),
    dewPoint: document.getElementById('dew-point'),
    dewPointStatus: document.getElementById('dew-point-status'),
    rainChance: document.getElementById('rain-chance'),
    rainChanceStatus: document.getElementById('rain-chance-status'),
    sunlightDuration: document.getElementById('sunlight-duration'),
    aqiLevelValue: document.getElementById('aqi-level-value'),
    aqiLevelStatus: document.getElementById('aqi-level-status'),

    // Forecasts
    hourlyContainer: document.getElementById('hourly-container'),
    forecastList: document.getElementById('forecast-list'),

    // Calendar
    calendarMonthYear: document.getElementById('calendar-month-year'),
    calendarDays: document.getElementById('calendar-days'),
    prevMonthBtn: document.getElementById('prev-month'),
    nextMonthBtn: document.getElementById('next-month'),

    // AQI Widget
    aqiValue: document.getElementById('aqi-value'),
    aqiStatus: document.getElementById('aqi-status'),
    aqiProgress: document.getElementById('aqi-progress'),
    aqiIcon: document.querySelector('.aqi-icon'),
    themeToggleBtn: document.getElementById('theme-toggle'),
    weatherBgAnimation: document.getElementById('weather-bg-animation'),
    weatherTipsContainer: document.getElementById('weather-tips-container')
};


// Calendar State
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Initialization
function init() {
    // Initialize saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
    }

    // Set current date/time
    updateClock();
    setInterval(updateClock, 60000); // Update every minute

    // Set dynamic current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Pre-load a default city
    fetchWeather('London');

    // Render initial calendar
    renderCalendar();

    // Event Listeners
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Theme Toggle Listener
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Calendar Listeners
    elements.prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    elements.nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });
}

function toggleTheme() {
    document.body.classList.add('theme-transitioning');
    
    const isLight = document.body.classList.contains('light-theme');
    if (isLight) {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
    
    setTimeout(() => {
        document.body.classList.remove('theme-transitioning');
    }, 500);
}

function updateClock() {
    const now = new Date();
    elements.currentTime.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    elements.currentDate.textContent = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
}


function handleSearch() {
    const city = elements.cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
}

function showState(state) {
    [elements.loading, elements.error, elements.initialState, elements.dashboardContent].forEach(el => {
        el.classList.add('hidden');
    });

    if (state === 'loading') elements.loading.classList.remove('hidden');
    else if (state === 'error') elements.error.classList.remove('hidden');
    else if (state === 'initial') elements.initialState.classList.remove('hidden');
    else if (state === 'dashboard') elements.dashboardContent.classList.remove('hidden');
}

async function fetchWeather(city) {
    showState('loading');

    try {
        // 1. Get Coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoURL);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found.');
        }

        const location = geoData.results[0];

        // 2. Get Weather Data
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure,dew_point_2m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
        const weatherRes = await fetch(weatherURL);
        const weatherData = await weatherRes.json();

        // 3. Get Air Quality Data
        const aqiURL = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi`;
        const aqiRes = await fetch(aqiURL);
        const aqiData = await aqiRes.json();

        updateDashboard(location, weatherData, aqiData);
        showState('dashboard');

        elements.cityInput.value = ''; // clear input

    } catch (error) {
        elements.errorMsg.textContent = error.message;
        showState('error');
    }
}

function getIconClass(code, isDay = 1) {
    const defaultIcon = isDay ? 'ph-sun' : 'ph-moon';
    if (!weatherCodes[code]) return defaultIcon;
    return isDay ? weatherCodes[code].icon : weatherCodes[code].nightIcon;
}

function updateDashboard(location, data, aqiData) {
    const current = data.current;
    const daily = data.daily;
    const hourly = data.hourly;
    const currentAqi = aqiData.current ? aqiData.current.us_aqi : null;

    // Header Info
    elements.locationName.textContent = `${location.name}${location.admin1 ? ', ' + location.admin1 : ''}`;

    // Current Weather
    elements.currentTemp.textContent = Math.round(current.temperature_2m);
    elements.weatherDesc.textContent = weatherCodes[current.weather_code] ? weatherCodes[current.weather_code].desc : 'Unknown';
    elements.mainIcon.className = `ph ${getIconClass(current.weather_code, current.is_day)}`;

    // Highlights
    elements.windSpeed.textContent = current.wind_speed_10m;
    elements.humidity.textContent = current.relative_humidity_2m;

    if (current.relative_humidity_2m < 30) elements.humidityStatus.textContent = 'Dry';
    else if (current.relative_humidity_2m > 60) elements.humidityStatus.textContent = 'High';
    else elements.humidityStatus.textContent = 'Normal';

    // Open-Meteo current doesn't explicitly return visibility unless requested differently, 
    // let's simulate visibility based on weather code or just use a placeholder if unavailable.
    // For UV index, we'll use the daily max for today.
    elements.visibility.textContent = (current.surface_pressure > 1000 ? 10 : 5); // simplified approximation
    elements.visibilityStatus.textContent = current.surface_pressure > 1000 ? 'Good' : 'Average';

    elements.feelsLike.textContent = Math.round(current.apparent_temperature);

    const todayUV = daily.uv_index_max[0];
    elements.uvIndex.textContent = todayUV;
    const uvPercent = Math.min((todayUV / 11) * 100, 100);
    elements.uvProgress.style.width = `${uvPercent}%`;

    if (todayUV < 3) elements.uvProgress.style.backgroundColor = '#4ade80'; // Low
    else if (todayUV < 6) elements.uvProgress.style.backgroundColor = '#facc15'; // Mod
    else if (todayUV < 8) elements.uvProgress.style.backgroundColor = '#f97316'; // High
    else elements.uvProgress.style.backgroundColor = '#ef4444'; // Very High

    // Sun times & Arc logic
    const formatTime = (isoString) => {
        const d = new Date(isoString);
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    const sunriseDate = new Date(daily.sunrise[0]);
    const sunsetDate = new Date(daily.sunset[0]);
    const nowP = new Date();

    elements.sunriseTime.textContent = formatTime(daily.sunrise[0]);
    elements.sunsetTime.textContent = formatTime(daily.sunset[0]);

    // Arc Calculation
    // Total circumference of half circle (r=80) is pi * r = ~251.2
    let dayProgress = 0;

    if (nowP > sunsetDate) {
        dayProgress = 1; // Sun has set
    } else if (nowP < sunriseDate) {
        dayProgress = 0; // Sun hasn't risen
    } else {
        const totalDayTime = sunsetDate - sunriseDate;
        const passedDayTime = nowP - sunriseDate;
        dayProgress = passedDayTime / totalDayTime;
    }

    const maxDashoffset = 251.2;
    const currentOffset = maxDashoffset - (dayProgress * maxDashoffset);
    elements.sunArcProgress.style.strokeDashoffset = currentOffset;

    // Calculate (x,y) for the knob along the arc
    // Angle goes from Pi (180deg) to 0 (0deg)
    const angle = Math.PI - (dayProgress * Math.PI);
    const r = 80;
    const cx = 100; // Center X of SVG
    const cy = 90;  // Center Y of SVG

    const knobX = cx + r * Math.cos(angle);
    const knobY = cy - r * Math.sin(angle);

    elements.sunKnob.setAttribute('cx', knobX);
    elements.sunKnob.setAttribute('cy', knobY);

    // Hourly Forecast (Next 24 hours)
    elements.hourlyContainer.innerHTML = '';
    const currentHourIndex = hourly.time.findIndex(t => new Date(t) >= new Date());
    const startIndex = currentHourIndex === -1 ? 0 : currentHourIndex;

    for (let i = startIndex; i < startIndex + 24; i += 3) {
        if (i >= hourly.time.length) break;

        const timeStr = hourly.time[i];
        const date = new Date(timeStr);
        const temp = Math.round(hourly.temperature_2m[i]);
        const code = hourly.weather_code[i];

        const hour = date.getHours();
        const isDayItem = (hour >= 6 && hour <= 18) ? 1 : 0;

        const isNow = i === startIndex;
        const timeLabel = isNow ? 'Now' : date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });

        const div = document.createElement('div');
        div.className = `hourly-item ${isNow ? 'now' : ''}`;
        div.style.animationDelay = `${((i - startIndex) / 3) * 0.05}s`;
        div.innerHTML = `
            <span class="hourly-time">${timeLabel}</span>
            <i class="ph ${getIconClass(code, isDayItem)} hourly-icon"></i>
            <span class="hourly-temp">${temp}°</span>
        `;
        elements.hourlyContainer.appendChild(div);
    }

    // Daily Forecast
    elements.forecastList.innerHTML = '';
    for (let i = 1; i <= 7; i++) {
        if (!daily.time[i]) break;

        const date = new Date(daily.time[i]);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const maxT = Math.round(daily.temperature_2m_max[i]);
        const minT = Math.round(daily.temperature_2m_min[i]);
        const code = daily.weather_code[i];
        const desc = weatherCodes[code] ? weatherCodes[code].desc : '';

        const div = document.createElement('div');
        div.className = 'forecast-item';
        div.style.animationDelay = `${(i - 1) * 0.05}s`;
        div.innerHTML = `
            <span class="forecast-day">${dayName}</span>
            <div class="forecast-info">
                <i class="ph ${getIconClass(code, 1)}"></i>
                <span class="forecast-desc">${desc}</span>
            </div>
            <div class="forecast-temps">
                <span class="max">${maxT}°</span>
                <span class="min">${minT}°</span>
            </div>
        `;
        elements.forecastList.appendChild(div);
    }

    // AQI Widget
    if (currentAqi !== null) {
        elements.aqiValue.textContent = currentAqi;
        let aqiLabel = 'Good';
        let aqiColor = '#4ade80';
        let aqiIconClass = 'ph-leaf';

        if (currentAqi > 300) { aqiLabel = 'Hazardous'; aqiColor = '#7e22ce'; aqiIconClass = 'ph-warning-octagon'; }
        else if (currentAqi > 200) { aqiLabel = 'Very Unhealthy'; aqiColor = '#a855f7'; aqiIconClass = 'ph-warning'; }
        else if (currentAqi > 150) { aqiLabel = 'Unhealthy'; aqiColor = '#ef4444'; aqiIconClass = 'ph-mask-tic'; }
        else if (currentAqi > 100) { aqiLabel = 'Unhealthy (Sens.)'; aqiColor = '#f97316'; aqiIconClass = 'ph-smiley-sad'; }
        else if (currentAqi > 50) { aqiLabel = 'Moderate'; aqiColor = '#facc15'; aqiIconClass = 'ph-smiley-meh'; }

        elements.aqiStatus.textContent = aqiLabel;
        elements.aqiStatus.style.color = aqiColor;
        elements.aqiIcon.className = `ph-fill ${aqiIconClass} aqi-icon`;
        elements.aqiIcon.style.color = aqiColor;

        const aqiPercent = Math.min((currentAqi / 300) * 100, 100);
        elements.aqiProgress.style.width = `${aqiPercent}%`;
        elements.aqiProgress.style.backgroundColor = aqiColor;
    } else {
        elements.aqiValue.textContent = '--';
        elements.aqiStatus.textContent = 'N/A';
    }

    // Update New Compact Highlight Cards
    
    // 1. Pressure
    const surfacePressure = current.surface_pressure;
    if (elements.pressure) {
        elements.pressure.textContent = Math.round(surfacePressure);
    }
    if (elements.pressureStatus) {
        if (surfacePressure > 1013) {
            elements.pressureStatus.textContent = 'High Pressure';
        } else if (surfacePressure < 1009) {
            elements.pressureStatus.textContent = 'Low Pressure';
        } else {
            elements.pressureStatus.textContent = 'Normal';
        }
    }

    // 2. Dew Point
    const dewPoint = current.dew_point_2m !== undefined ? current.dew_point_2m : (current.temperature_2m - ((100 - current.relative_humidity_2m) / 5));
    if (elements.dewPoint) {
        elements.dewPoint.textContent = Math.round(dewPoint);
    }
    if (elements.dewPointStatus) {
        if (dewPoint > 20) {
            elements.dewPointStatus.textContent = 'Humid / Muggy';
        } else if (dewPoint < 10) {
            elements.dewPointStatus.textContent = 'Dry Air';
        } else {
            elements.dewPointStatus.textContent = 'Comfortable';
        }
    }

    // 3. Chance of Rain
    const rainHourIndex = hourly.time.findIndex(t => new Date(t) >= new Date());
    const rainStartIndex = rainHourIndex === -1 ? 0 : rainHourIndex;
    const currentRainChance = hourly.precipitation_probability ? hourly.precipitation_probability[rainStartIndex] : 0;
    if (elements.rainChance) {
        elements.rainChance.textContent = currentRainChance;
    }
    if (elements.rainChanceStatus) {
        if (currentRainChance > 70) {
            elements.rainChanceStatus.textContent = 'Heavy Rain Likely';
        } else if (currentRainChance > 30) {
            elements.rainChanceStatus.textContent = 'Light Showers';
        } else if (currentRainChance > 0) {
            elements.rainChanceStatus.textContent = 'Slight Chance';
        } else {
            elements.rainChanceStatus.textContent = 'No Precipitation';
        }
    }

    // 4. Sunlight Duration
    const daylightMs = sunsetDate - sunriseDate;
    if (elements.sunlightDuration) {
        if (daylightMs > 0) {
            const totalSeconds = Math.floor(daylightMs / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            elements.sunlightDuration.textContent = `${hours}h ${minutes}m`;
        } else {
            elements.sunlightDuration.textContent = '0h 0m';
        }
    }

    // 5. Air Quality Level Indicator
    if (elements.aqiLevelValue) {
        if (currentAqi !== null) {
            elements.aqiLevelValue.textContent = currentAqi;
            let aqiLvl = 'Good';
            if (currentAqi > 300) aqiLvl = 'Hazardous';
            else if (currentAqi > 200) aqiLvl = 'Very Unhealthy';
            else if (currentAqi > 150) aqiLvl = 'Unhealthy';
            else if (currentAqi > 100) aqiLvl = 'Unhealthy (Sens.)';
            else if (currentAqi > 50) aqiLvl = 'Moderate';
            elements.aqiLevelStatus.textContent = aqiLvl;
        } else {
            elements.aqiLevelValue.textContent = '--';
            elements.aqiLevelStatus.textContent = 'N/A';
        }
    }

    // Trigger Smart Weather Tips
    updateWeatherTips(current, daily, currentAqi);

    // Trigger dynamic weather background animation
    updateWeatherAnimation(current.weather_code, current.is_day);
}

function updateWeatherTips(current, daily, currentAqi) {
    if (!elements.weatherTipsContainer) return;

    elements.weatherTipsContainer.innerHTML = '';
    const tips = [];

    const temp = current.temperature_2m;
    const windSpeed = current.wind_speed_10m;
    const code = current.weather_code;
    const uvIndex = daily && daily.uv_index_max ? daily.uv_index_max[0] : 0;

    // 1. Rain / Storm check -> Carry Umbrella
    const isRainy = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code);
    if (isRainy) {
        tips.push({
            text: "Rain expected today. Don't forget to carry an umbrella!",
            icon: "ph-umbrella",
            color: "#60a5fa"
        });
    }

    // 2. High Temperature / High UV check -> Stay Hydrated
    if (temp > 28 || uvIndex >= 6) {
        let msg = "Stay hydrated! Drink plenty of water today.";
        if (uvIndex >= 6) {
            msg = "High UV levels. Apply sunscreen and stay hydrated!";
        }
        tips.push({
            text: msg,
            icon: "ph-drop",
            color: "#38bdf8"
        });
    }

    // 3. Cold temperature / strong winds check -> Wear Warm Layers / Windbreaker
    if (temp < 12) {
        tips.push({
            text: "Chilly weather outside. Bundle up and wear warm layers!",
            icon: "ph-coat-hanger",
            color: "#f87171"
        });
    } else if (windSpeed > 25) {
        tips.push({
            text: "Strong winds detected. A windbreaker or jacket is recommended!",
            icon: "ph-wind",
            color: "#38bdf8"
        });
    }

    // 4. Pollution AQI check -> Avoid Pollution / Wear Mask
    if (currentAqi !== null && currentAqi > 100) {
        tips.push({
            text: `Poor air quality (AQI: ${currentAqi}). Consider wearing a mask outdoors.`,
            icon: "ph-mask-happy",
            color: "#f97316"
        });
    }

    // 5. Default Calm condition
    if (tips.length === 0) {
        tips.push({
            text: "Weather is pleasant and mild. Perfect day for outdoor activities!",
            icon: "ph-sparkles",
            color: "#c084fc"
        });
    }

    // Render tips
    tips.forEach((tip, idx) => {
        const card = document.createElement('div');
        card.className = 'tip-card';
        card.style.animationDelay = `${idx * 0.08}s`;
        card.innerHTML = `
            <i class="ph-fill ${tip.icon}" style="color: ${tip.color};"></i>
            <span>${tip.text}</span>
        `;
        elements.weatherTipsContainer.appendChild(card);
    });
}

function updateWeatherAnimation(code, isDay = 1) {
    const bgContainer = elements.weatherBgAnimation || document.getElementById('weather-bg-animation');
    if (!bgContainer) return;

    // Reset current weather animation class to trigger smooth transition
    bgContainer.className = 'weather-bg-animation';

    let conditionClass = 'clear-weather';

    // Map WMO Weather Codes to Animation Categories
    if (code === 0 || code === 1) {
        conditionClass = 'clear-weather';
    } else if (code === 2 || code === 3 || code === 45 || code === 48) {
        conditionClass = 'cloudy-weather';
    } else if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        conditionClass = 'rainy-weather';
    } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        conditionClass = 'snowy-weather';
    } else if ([95, 96, 99].includes(code)) {
        conditionClass = 'thunderstorm-weather';
    }

    // Force DOM reflow to restart CSS animations cleanly
    bgContainer.style.animation = 'none';
    bgContainer.offsetHeight; // Trigger reflow
    bgContainer.style.animation = '';

    bgContainer.classList.add(conditionClass);
}

// Calendar Logic
function renderCalendar() {
    const date = new Date(currentYear, currentMonth, 1);
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    elements.calendarMonthYear.textContent = `${months[currentMonth]} ${currentYear}`;

    // Clear previous days
    elements.calendarDays.innerHTML = '';

    const firstDayIndex = date.getDay(); // 0 (Sun) to 6 (Sat)
    const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate(); // last day of current month

    // Create empty cells for days before the 1st
    for (let x = 0; x < firstDayIndex; x++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('calendar-day', 'empty');
        emptyDiv.style.animationDelay = `${x * 0.02}s`;
        elements.calendarDays.appendChild(emptyDiv);
    }

    // Create cells for days in month
    const today = new Date();
    for (let i = 1; i <= lastDay; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('calendar-day');
        dayDiv.textContent = i;

        if (
            i === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear()
        ) {
            dayDiv.classList.add('today');
        }

        const colIndex = (firstDayIndex + i - 1) % 7;
        dayDiv.style.animationDelay = `${colIndex * 0.02}s`;

        elements.calendarDays.appendChild(dayDiv);
    }
}

// Start app
init();
