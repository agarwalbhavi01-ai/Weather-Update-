const apiKey = "b57868bb523c4a3b9e6194013261302";
let currentUnit = "C";

// Enter key support
document.getElementById("locationInput")
    .addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            getWeather();
        }
    });

async function getWeather(locationParam = null) {

    const location = locationParam || 
        document.getElementById("locationInput").value;

    if (!location) return alert("Enter city name");

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=3&aqi=yes`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
        document.getElementById("weatherResult").innerHTML = data.error.message;
        return;
    }

    displayWeather(data);
    displayForecast(data);
    changeBackground(data.current.condition.text);
}

function displayWeather(data) {

    const temp = currentUnit === "C" 
        ? data.current.temp_c + "°C"
        : data.current.temp_f + "°F";

    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <img src="https:${data.current.condition.icon}">
        <p><strong>${temp}</strong></p>
        <p>${data.current.condition.text}</p>
        <p>Humidity: ${data.current.humidity}%</p>
    `;
}

function displayForecast(data) {

    let forecastHTML = "";

    data.forecast.forecastday.forEach(day => {
        forecastHTML += `
            <div class="forecast-day">
                <p>${day.date}</p>
                <img src="https:${day.day.condition.icon}">
                <p>${day.day.avgtemp_c}°C</p>
            </div>
        `;
    });

    document.getElementById("forecast").innerHTML = forecastHTML;
}

function toggleUnit() {
    currentUnit = currentUnit === "C" ? "F" : "C";
    getWeather();
}

// Auto detect location
function getCurrentLocation() {
    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeather(`${lat},${lon}`);
    });
}

// Dynamic background
function changeBackground(condition) {

    if (condition.includes("Sunny")) {
        document.body.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
    } 
    else if (condition.includes("Rain")) {
        document.body.style.background = "linear-gradient(135deg, #4e73df, #1cc88a)";
    } 
    else if (condition.includes("Cloud")) {
        document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
    } 
    else {
        document.body.style.background = "linear-gradient(135deg, #4facfe, #00f2fe)";
    }
}
