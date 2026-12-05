import { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";

import "./App.css";

function App() {
  const [city, setCity] = useState("Colombo");
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(cityName) {
    try {
      setLoading(true);
      setError("");

      // Step 1: Find city coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to search for the city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Please try another city.");
      }

      const cityData = geoData.results[0];

      const selectedLocation = {
        name: cityData.name,
        country: cityData.country,
        latitude: cityData.latitude,
        longitude: cityData.longitude
      };

      // Step 2: Fetch weather using coordinates
      const params = new URLSearchParams({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        current: [
          "temperature_2m",
          "relative_humidity_2m",
          "apparent_temperature",
          "is_day",
          "precipitation",
          "weather_code",
          "wind_speed_10m"
        ].join(","),
        daily: [
          "weather_code",
          "temperature_2m_max",
          "temperature_2m_min"
        ].join(","),
        timezone: "auto",
        forecast_days: "5"
      });

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params}`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to fetch weather information.");
      }

      const weatherData = await weatherResponse.json();

      if (weatherData.error) {
        throw new Error(
          weatherData.reason || "Weather data is unavailable."
        );
      }

      setLocation(selectedLocation);
      setWeather(weatherData);

    } catch (err) {
      setError(err.message || "Something went wrong.");
      setWeather(null);
      setLocation(null);
    } finally {
      setLoading(false);
    }
  }

  // Load Colombo weather when the application starts
  useEffect(() => {
    fetchWeather("Colombo");
  }, []);

  return (
    <div className="app">
      <div className="weather-container">

        <header className="app-header">
          <h1>🌤️ Weather App</h1>
          <p>Check the weather anywhere in the world</p>
        </header>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={fetchWeather}
          loading={loading}
        />

        {loading && (
          <div className="message">
            <p>Loading weather information...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && weather && location && (
          <>
            <CurrentWeather
              weather={weather}
              location={location}
            />

            <ForecastList daily={weather.daily} />
          </>
        )}

        <footer className="app-footer">
          <p>
            Weather data provided by{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
            >
              Open-Meteo
            </a>
          </p>
        </footer>

      </div>
    </div>
  );
}

export default App;
