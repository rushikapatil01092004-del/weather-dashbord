const apiKey = "1ae11b5a6bf7a1695cc0e6f1168059b5"; // 🔑 replace with your OpenWeather API key
const weatherDiv = document.getElementById("weather");
const forecastDiv = document.getElementById("forecast");

// Search button
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    getWeather(city);
  }
});

// Geolocation button
document.getElementById("locationBtn").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        alert("Location access denied.");
      }
    );
  } else {
    alert("Geolocation not supported.");
  }
});

// Fetch current weather by city
async function getWeather(city) {
  try {
    const res = await fetch(
      https//api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=1ae11b5a6bf7a1695cc0e6f1168059b5
    );
    const data = await res.json();
    console.log("API Response:", data); // Debugging

    if (data.cod !== 200) {
      weatherDiv.innerHTML = <p>Error: ${data.message}</p>;
      forecastDiv.innerHTML = "";
      return;
    }

    displayCurrentWeather(data);
    getForecast(data.coord.lat, data.coord.lon);
  } catch (error) {
    console.error("Fetch error:", error);
    weatherDiv.innerHTML = <p>Error fetching data</p>;
  }
}


// Fetch weather by coordinates (for location)
async function getWeatherByCoords(lat, lon) {
  try {
    const res = await fetch(
      https//api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}
    );
    const data = await res.json();

    displayCurrentWeather(data);
    getForecast(lat, lon);
  } catch (error) {
    weatherDiv.innerHTML = <p>Error fetching data</p>;
  }
}

// Display current weather
function displayCurrentWeather(data) {
  weatherDiv.innerHTML = `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind Speed: ${data.wind.speed} m/s</p>
    <p>Condition: ${data.weather[0].description}</p>
    <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
  `;
}

// Fetch 5-day forecast
async function getForecast(lat, lon) {
  try {
    const res = await fetch(
      https//api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}
    );
    const data = await res.json();

    forecastDiv.innerHTML = "<h3>5-Day Forecast</h3>";
    const dailyData = {};

    // Group forecast data by date
    data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];
      if (!dailyData[date]) {
        dailyData[date] = item;
      }
    });

    // Show next 5 days
    const dates = Object.keys(dailyData).slice(0, 5);
    dates.forEach((date) => {
      const day = dailyData[date];
      forecastDiv.innerHTML += `
        <div class="day">
          <p>${new Date(date).toDateString()}</p>
          <p>Temp: ${day.main.temp} °C</p>
          <p>${day.weather[0].description}</p>
          <img src="http://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        </div>
      `;
    });
  } catch (error) {
    forecastDiv.innerHTML = <p>Error loading forecast</p>;
  }
}