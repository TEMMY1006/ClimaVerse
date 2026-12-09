
import { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";

import { searchCity, getWeather } from "./WeatherApi";

function App() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadCityWeather(cityData) {
    setLoading(true);
    setError("");

    try {
      const result = await getWeather(
        cityData.latitude,
        cityData.longitude
      );

      setCity(cityData);
      setWeather(result);
    } catch (err) {
      setError(err.message || "Unable to load weather.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const cities = await searchCity(search.trim());

      const selectedCity = cities[0];

      const result = await getWeather(
        selectedCity.latitude,
        selectedCity.longitude
      );

      setCity(selectedCity);
      setWeather(result);
      setSearch("");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function loadDefaultWeather() {
      try {
        const cities = await searchCity("Lagos");
        const defaultCity = cities[0];

        const result = await getWeather(
          defaultCity.latitude,
          defaultCity.longitude
        );

        setCity(defaultCity);
        setWeather(result);
      } catch (err) {
        setError(err.message || "Unable to load default weather.");
      }
    }

    loadDefaultWeather();
  }, []);

  return (
    <div className="app">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <header className="navbar">
        <a href="/" className="logo">
          <span className="logo-icon">☀</span>
          Clima<span>Verse</span>
        </a>

        <div className="nav-right">
          <span className="live-status">
            <span className="live-dot"></span>
            Weather Live
          </span>
        </div>
      </header>

      <main className="main-container">
        <section className="hero">
          <span className="hero-tag">YOUR WORLD. YOUR WEATHER.</span>

          <h1>
            Discover the weather.
            <br />
            <span>Experience every moment.</span>
          </h1>

          <p>
            Explore real-time weather conditions and forecasts
            from cities around the world.
          </p>

          <SearchBar
            search={search}
            setSearch={setSearch}
            onSearch={handleSearch}
            loading={loading}
          />
        </section>

        {loading && (
          <div className="status-message">
            <div className="loader"></div>
            <p>Exploring the weather...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <span>⚠️</span>
            {error}
          </div>
        )}

        {!loading && weather && city && (
          <>
            <CurrentWeather weather={weather} city={city} />

            <Forecast weather={weather} />

            <div className="update-info">
              <span>
                <span className="live-dot"></span>
                Weather data loaded
              </span>

              <span>
                {weather.current.time.replace("T", " ")}
              </span>
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <a href="/" className="footer-logo">
          Clima<span>Verse</span>
        </a>

        <p>Weather Insights. Anytime. Anywhere.</p>

        <p className="footer-credit">
          Weather data provided by{" "}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
          >
            Open-Meteo
          </a>
        </p>

        <p className="copyright">
          © 2026 ClimaVerse. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
