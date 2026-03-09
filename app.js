function WeatherApp() {
    this.apiKey = "39e8b3510f18095aaba53edaf2663c73"; // replace with your API key
    this.searchInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");
    this.weatherContainer = document.getElementById("weatherResult");
    this.recentContainer = document.getElementById("recentSearches");

    this.recentCities = JSON.parse(localStorage.getItem("recentCities")) || [];
    this.lastCity = localStorage.getItem("lastCity") || "";

    this.init();
}

WeatherApp.prototype.init = function () {
    this.searchBtn.addEventListener("click", this.handleSearch.bind(this));
    this.searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.handleSearch();
    });

    this.renderRecentCities();

    if (this.lastCity) {
        this.fetchWeather(this.lastCity);
    }
};

WeatherApp.prototype.handleSearch = function () {
    const city = this.searchInput.value.trim();
    if (!city) return;

    this.fetchWeather(city);
    this.saveCity(city);
    this.searchInput.value = "";
};

WeatherApp.prototype.saveCity = function (city) {

    if (!this.recentCities.includes(city)) {
        this.recentCities.unshift(city);
    }

    if (this.recentCities.length > 5) {
        this.recentCities.pop();
    }

    localStorage.setItem("recentCities", JSON.stringify(this.recentCities));
    localStorage.setItem("lastCity", city);

    this.renderRecentCities();
};

WeatherApp.prototype.renderRecentCities = function () {

    this.recentContainer.innerHTML = "";

    this.recentCities.forEach(city => {
        const btn = document.createElement("button");
        btn.textContent = city;

        btn.addEventListener("click", () => {
            this.fetchWeather(city);
            localStorage.setItem("lastCity", city);
        });

        this.recentContainer.appendChild(btn);
    });

};

WeatherApp.prototype.fetchWeather = function (city) {

    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

    fetch(weatherURL)
        .then(res => res.json())
        .then(data => {

            if (data.cod !== 200) {
                this.weatherContainer.innerHTML = "City not found";
                return;
            }

            const temp = data.main.temp;
            const desc = data.weather[0].description;
            const humidity = data.main.humidity;

            this.weatherContainer.innerHTML = `
                <h2>${data.name}</h2>
                <p>Temperature: ${temp}°C</p>
                <p>Weather: ${desc}</p>
                <p>Humidity: ${humidity}%</p>
            `;
        })
        .catch(() => {
            this.weatherContainer.innerHTML = "Error fetching weather data";
        });
};

document.addEventListener("DOMContentLoaded", function () {
    new WeatherApp();
});