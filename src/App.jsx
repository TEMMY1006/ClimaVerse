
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
    setWeather(null);

    try {
      const result = await getWeather(
        cityData.latitude,
        cityData.longitude
      );

      setCity(cityData);
      setWeather(result);
      setSearch("");
    } catch (err) {
      setError(err.message || "Something went wrong.");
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
    setWeather(null);

    try {
      const cities = await searchCity(search.trim());
      await loadCityWeather(cities[0]);
    } catch (err) {
      setError(err.message || "Unable to find city.");
      setLoading(false);
    }
  }

  useEffect(() => {
    async function loadDefaultWeather() {
      try {
        const cities = await searchCity("Lagos");
        await loadCityWeather(cities[0]);
      } catch (err) {
        setError(err.message);
      }
    }

    loadDefaultWeather();
  }, []);

  return (
    <div className="app">
      <header className="navbar">
        <a href="/" className="logo">
          <span>☀</span> ClimaVerse
        </a>

        <p>Weather Insights. Anytime. Anywhere.</p>
      </header>

      <main className="main-container">
        <section className="hero">
          <p className="small-label">YOUR WEATHER COMPANION</p>

          <h1>
            Check the weather.
            <span> Plan your day.</span>
          </h1>

          <p className="hero-description">
            Get accurate weather information and forecasts
            for cities around the world.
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
            <p>Getting weather information...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {!loading && weather && city && (
          <>
            <CurrentWeather
              weather={weather}
              city={city}
            />

            <Forecast weather={weather} />

            <p className="last-updated">
              Local time: {weather.current.time.replace("T", " ")}
              {" "}({weather.timezone})
            </p>
          </>
        )}
      </main>

      <footer className="footer">
        <h2>ClimaVerse</h2>
        <p>Weather Insights. Anytime. Anywhere.</p>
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
        <p>© 2026 ClimaVerse. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
