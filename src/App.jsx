import React, { useState } from "react";
import "./App.css";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm, WiFog } from "weather-icons-react";

function App() {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);

  const fetchData = async () => {
    const key = "7d30e10eff703bc1cb03cb3192779304";
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${key}&units=metric`;

    try {
      let resp = await fetch(URL);
      let weatherData = await resp.json();
      setData(weatherData);
    } catch (err) {
      console.log("Error fetching data:", err);
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return <WiDaySunny size={64} color="#FFD700" />;
      case "Clouds":
        return <WiCloud size={64} color="#B0C4DE" />;
      case "Rain":
      case "Drizzle":
        return <WiRain size={64} color="#00BFFF" />;
      case "Snow":
        return <WiSnow size={64} color="#ADD8E6" />;
      case "Thunderstorm":
        return <WiThunderstorm size={64} color="#FFA500" />;
      default:
        return <WiFog size={64} color="#C0C0C0" />;
    }
  };

  return (
    <div className="app-container">
      <h1>Weather Dashboard</h1>

      <div className="input-container">
        <input
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city"
          value={input}
          type="text"
        />
        <button onClick={fetchData}>Search</button>
      </div>

      {data && data.main ? (
        <div className="weather-card">
          <h2>{data.name}</h2>
          <div className="weather-icon">{getWeatherIcon(data.weather[0].main)}</div>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Weather: {data.weather[0].description}</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind: {data.wind.speed} m/s</p>
        </div>
      ) : (
        data && data.cod === "404" && <p className="error">City not found</p>
      )}
    </div>
  );
}

export default App;
