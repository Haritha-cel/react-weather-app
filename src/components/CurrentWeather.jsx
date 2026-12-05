
import { getWeatherInfo } from "../utils/weather";

function CurrentWeather({ weather, location }) {
  const info = getWeatherInfo(weather.current.weather_code);

  return (
    <section className="current-weather">
      <div className="location">
        <h2>{location.name}</h2>
        <p>{location.country}</p>
      </div>

      <div className="weather-main">
        <span className="weather-icon">{info.icon}</span>

        <div>
          <h1>{Math.round(weather.current.temperature_2m)}°C</h1>
          <p>{info.description}</p>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <span>💧</span>
          <div>
            <p>Humidity</p>
            <strong>
              {weather.current.relative_humidity_2m}%
            </strong>
          </div>
        </div>

        <div className="detail-card">
          <span>💨</span>
          <div>
            <p>Wind Speed</p>
            <strong>
              {weather.current.wind_speed_10m} km/h
            </strong>
          </div>
        </div>

        <div className="detail-card">
          <span>🌡️</span>
          <div>
            <p>Feels Like</p>
            <strong>
              {Math.round(weather.current.apparent_temperature)}°C
            </strong>
          </div>
        </div>

        <div className="detail-card">
          <span>🌧️</span>
          <div>
            <p>Precipitation</p>
            <strong>
              {weather.current.precipitation} mm
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentWeather;
