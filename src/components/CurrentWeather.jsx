
import { getWeatherInfo } from "../WeatherApi";

function CurrentWeather({ weather, city }) {
  if (!weather) return null;

  const current = weather.current;
  const [description, icon] = getWeatherInfo(
    current.weather_code
  );

  return (
    <section className="current-weather">
      <div className="weather-location">
        <div>
          <p className="small-label">CURRENT WEATHER</p>
          <h2>{city.name}, {city.country}</h2>
          <p className="weather-description">{description}</p>
        </div>

        <div className="weather-icon">{icon}</div>
      </div>

      <div className="temperature">
        <h1>{Math.round(current.temperature_2m)}°</h1>
        <p>Feels like {Math.round(current.apparent_temperature)}°C</p>
      </div>

      <div className="weather-stats">
        <div className="stat-card">
          <span>💧</span>
          <div>
            <p>Humidity</p>
            <h3>{current.relative_humidity_2m}%</h3>
          </div>
        </div>

        <div className="stat-card">
          <span>💨</span>
          <div>
            <p>Wind Speed</p>
            <h3>{current.wind_speed_10m} km/h</h3>
          </div>
        </div>

        <div className="stat-card">
          <span>🌧️</span>
          <div>
            <p>Precipitation</p>
            <h3>{current.precipitation} mm</h3>
          </div>
        </div>

        <div className="stat-card">
          <span>🌡️</span>
          <div>
            <p>Temperature</p>
            <h3>{Math.round(current.temperature_2m)}°C</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentWeather;
