const userWeather = document.querySelector("[data-userWeather]");
const searchWeather = document.querySelector("[data-searchWeather]");
const searchBtn = document.querySelector("[data-searchBtn]");
const searchInput = document.querySelector("[data-searchInput]");
const grantLocationContainer = document.querySelector("[data-grantLocationContainer]");
const grantAccessBtn = document.querySelector("[data-grantAccessBtn]");
const loadingContainer = document.querySelector("[data-loadingContainer]");
const weatherInfoContainer = document.querySelector("[data-weatherInfoContainer]");
const cityName = document.querySelector("[data-cityName]");
const countryIcon = document.querySelector("[data-countryIcon]");
const weatherDescription = document.querySelector("[data-weatherDescription]");
const weatherIcon = document.querySelector("[data-weatherIcon]");
const temperature = document.querySelector("[data-temperature]");
const windSpeed = document.querySelector("[data-windSpeed]");
const humidity = document.querySelector("[data-humidity]");
const cloudiness = document.querySelector("[data-cloudiness]");

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key
let currentTab = userWeather;

userWeather.classList.add("border-b-4", "border-white");

userWeather.addEventListener("click", () => {
    if(currentTab !== userWeather) {
        currentTab.classList.remove("border-b-4", "border-white");
        currentTab = userWeather;
        currentTab.classList.add("border-b-4", "border-white");

        const storedCoordinates = sessionStorage.getItem("user-coordinates");
        if(storedCoordinates) {
            const coordinates = JSON.parse(storedCoordinates);
            fetchUserWeatherInfo(coordinates);
        } else {
            grantLocationContainer.classList.remove("scale-0", "opacity-0");
            weatherInfoContainer.classList.add("scale-0", "opacity-0");
        }
    }
});


loadingContainer.classList.remove("scale-0", "opacity-0");
grantAccessBtn.addEventListener("click", getLocation);

function getLocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

function showPosition(position) {
    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    };
    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

async function fetchUserWeatherInfo(coordinates) {
    const {lat, lon} = coordinates;
    grantLocationContainer.classList.add("scale-0", "opacity-0");
    loadingContainer.classList.remove("scale-0", "opacity-0");
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

        if (!response.ok) {
            throw new Error("Unable to fetch weather data. Please try again.");
        }

        const data = await response.json();

        if (data.cod && data.cod !== 200) {
            throw new Error(data.message || "Weather data not available");
        }

        loadingContainer.classList.add("scale-0", "opacity-0");
        weatherInfoContainer.classList.remove("scale-0", "opacity-0");

        renderWeatherInfo(data);
    } catch (error) {
        loadingContainer.classList.add("scale-0", "opacity-0");
        grantLocationContainer.classList.remove("scale-0", "opacity-0");
        console.error("Weather fetch error:", error);
        alert(`Error: ${error.message}`);
    }
}

function renderWeatherInfo(weatherInfo) {
    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    weatherDescription.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temperature.innerText = `${Math.round(weatherInfo?.main?.temp)} °C`;
    windSpeed.innerText = weatherInfo?.wind?.speed;
    humidity.innerText = weatherInfo?.main?.humidity;
    cloudiness.innerText = weatherInfo?.clouds?.all;
}

window.addEventListener("load", () => {
    const storedCoordinates = sessionStorage.getItem("user-coordinates");
    if(storedCoordinates) {
        const coordinates = JSON.parse(storedCoordinates);
        loadingContainer.classList.remove("scale-0", "opacity-0");
        fetchUserWeatherInfo(coordinates);
    } else {
        grantLocationContainer.classList.remove("scale-0", "opacity-0");
        loadingContainer.classList.add("scale-0", "opacity-0");
    }
});

searchBtn.addEventListener("click", () => {
    if(currentTab !== searchWeather && searchInput.value !== "") {
        currentTab.classList.remove("border-b-4", "border-white");
        currentTab = searchWeather;
        currentTab.classList.add("border-b-4", "border-white");
    }

    const city = searchInput.value.trim();
    if(city === "") {
        alert("Please enter a city name");
        return;
    }
    fetchSearchWeatherInfo(city);
    searchInput.value = "";
});

// Allow Enter key to trigger search
searchInput.addEventListener("keypress", (event) => {
    if(event.key === "Enter") {
        searchBtn.click();
    }
});

async function fetchSearchWeatherInfo(city) {
    loadingContainer.classList.remove("scale-0", "opacity-0");
    weatherInfoContainer.classList.add("scale-0", "opacity-0");
    grantLocationContainer.classList.add("scale-0", "opacity-0");
    
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`City "${city}" not found. Please check the spelling.`);
            }
            throw new Error("Unable to fetch weather data. Please try again.");
        }

        const data = await response.json();

        if (data.cod && data.cod !== 200) {
            throw new Error(data.message || "Weather data not available");
        }

        loadingContainer.classList.add("scale-0", "opacity-0");
        weatherInfoContainer.classList.remove("scale-0", "opacity-0");
        renderWeatherInfo(data);
    } catch (error) {
        loadingContainer.classList.add("scale-0", "opacity-0");
        grantLocationContainer.classList.remove("scale-0", "opacity-0");
        console.error("Search weather error:", error);
        alert(`Error: ${error.message}`);
    }
}