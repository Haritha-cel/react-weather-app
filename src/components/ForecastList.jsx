
import { getWeatherInfo, formatDay } from "../utils/weather";

function ForecastList({ daily }) {
  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>

      <div className="forecast-list">
        {daily.time.map((date, index) => {
          const info = getWeatherInfo(daily.weather_code[index]);

          return (
            <div className="forecast-card" key={date}>
              <h3>{formatDay(date)}</h3>

              <span className="forecast-icon">
                {info.icon}
              </span>

              <p>{info.description}</p>

              <div className="forecast-temperatures">
                <strong>
                  {Math.round(daily.temperature_2m_max[index])}°
                </strong>

                <span>
                  {Math.round(daily.temperature_2m_min[index])}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ForecastList;
