
import { getWeatherInfo } from "../WeatherApi";

function Forecast({ weather }) {
  if (!weather) return null;

  const daily = weather.daily;

  function formatDay(date) {
    return new Date(date + "T12:00:00").toLocaleDateString(
      "en-US",
      { weekday: "short" }
    );
  }

  return (
    <section className="forecast-section">
      <div className="section-heading">
        <div>
          <p className="small-label">WEATHER OUTLOOK</p>
          <h2>5-Day Forecast</h2>
        </div>
        <span>Next 5 days</span>
      </div>

      <div className="forecast-grid">
        {daily.time.map((day, index) => {
          const [description, icon] = getWeatherInfo(
            daily.weather_code[index]
          );

          return (
            <div className="forecast-card" key={day}>
              <h3>{formatDay(day)}</h3>

              <div className="forecast-icon">{icon}</div>

              <p className="forecast-description">
                {description}
              </p>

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

export default Forecast;
