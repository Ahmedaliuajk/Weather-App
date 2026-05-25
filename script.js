const searchBtn = document.getElementById("search-btn");

const cityInput = document.getElementById("city-input");

const cityName = document.getElementById("city-name");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("wind-speed");


searchBtn.addEventListener("click", async function () {

    const city = cityInput.value;

    const apiKey = "ADD Your API KEY";

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);

    const data = await response.json();

    console.log(data);

    cityName.innerText = data.name;

    temperature.innerText = `${data.main.temp}°C`;

    description.innerText = data.weather[0].description;

    humidity.innerText = `Humidity: ${data.main.humidity}%`;

    windSpeed.innerText = `Wind Speed: ${data.wind.speed} km/h`;

});