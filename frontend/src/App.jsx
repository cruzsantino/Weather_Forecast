import React, { useState, useEffect } from 'react';
import Search from './components/Search';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherMetrics from './components/WeatherMetrics';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [units, setUnits] = useState(() => {
    return localStorage.getItem('skyflow_units') || 'metric';
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('skyflow_history');
    return saved ? JSON.parse(saved) : ['London', 'New York', 'Tokyo'];
  });

  const [currentCity, setCurrentCity] = useState(() => {
    return localStorage.getItem('skyflow_last_city') || 'London';
  });

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch weather and forecast from backend proxy
  const fetchWeather = async (cityToFetch, unitSystem) => {
    setLoading(true);
    setError(null);
    try {
      const weatherUrl = `${API_BASE_URL}/weather?city=${encodeURIComponent(cityToFetch)}&units=${unitSystem}`;
      const forecastUrl = `${API_BASE_URL}/forecast?city=${encodeURIComponent(cityToFetch)}&units=${unitSystem}`;

      // Call endpoints in parallel
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(forecastUrl)
      ]);

      if (!weatherRes.ok) {
        if (weatherRes.status === 404) {
          throw new Error(`City "${cityToFetch}" not found. Please try another name.`);
        }
        throw new Error('Failed to fetch current weather data.');
      }

      if (!forecastRes.ok) {
        throw new Error('Failed to fetch weather forecast data.');
      }

      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
      
      // Update city state
      setCurrentCity(weatherData.name);
      localStorage.setItem('skyflow_last_city', weatherData.name);

      // Add to search history if not already there
      updateHistory(weatherData.name);

    } catch (err) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  // Run fetch on mount, and whenever city or units change
  useEffect(() => {
    fetchWeather(currentCity, units);
  }, [currentCity, units]);

  const updateHistory = (cityName) => {
    setHistory((prev) => {
      // Remove city if it already exists (to move it to top)
      const filtered = prev.filter((item) => item.toLowerCase() !== cityName.toLowerCase());
      const updated = [cityName, ...filtered].slice(0, 5); // limit to 5 items
      localStorage.setItem('skyflow_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSearch = (searchedCity) => {
    fetchWeather(searchedCity, units);
  };

  const handleUnitToggle = (selectedUnit) => {
    setUnits(selectedUnit);
    localStorage.setItem('skyflow_units', selectedUnit);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('skyflow_history');
  };

  const handleDeleteHistoryItem = (itemToDelete) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item !== itemToDelete);
      localStorage.setItem('skyflow_history', JSON.stringify(updated));
      return updated;
    });
  };

  // Determine background class based on current weather condition
  const getThemeClass = () => {
    if (!weather || loading || error) return 'theme-default';
    
    const condition = weather.weather[0].main.toLowerCase();
    
    if (condition.includes('clear')) return 'theme-clear';
    if (condition.includes('cloud')) return 'theme-clouds';
    if (condition.includes('rain') || condition.includes('drizzle')) return 'theme-rain';
    if (condition.includes('snow')) return 'theme-snow';
    if (condition.includes('thunder') || condition.includes('storm')) return 'theme-storm';
    
    return 'theme-default';
  };

  return (
    <div className={`app-container ${getThemeClass()}`}>
      <div className="dashboard-width">
        {/* Header */}
        <header className="app-header">
          <div className="logo-section">
            <h1>
              Skyflow <span className="logo-badge">Live</span>
            </h1>
          </div>
          <div className="unit-toggle" role="group" aria-label="Temperature unit selection">
            <button
              onClick={() => handleUnitToggle('metric')}
              className={`unit-btn ${units === 'metric' ? 'active' : ''}`}
              aria-pressed={units === 'metric'}
            >
              °C
            </button>
            <button
              onClick={() => handleUnitToggle('imperial')}
              className={`unit-btn ${units === 'imperial' ? 'active' : ''}`}
              aria-pressed={units === 'imperial'}
            >
              °F
            </button>
          </div>
        </header>

        {/* Search Component */}
        <Search
          onSearch={handleSearch}
          history={history}
          onClearHistory={handleClearHistory}
          onDeleteHistoryItem={handleDeleteHistoryItem}
        />

        {/* Error Alert */}
        {error && (
          <div className="error-alert" role="alert">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="loader-wrapper">
            <div className="spinner" aria-label="Loading weather data"></div>
            <p className="loader-text">Loading local forecast...</p>
          </div>
        )}

        {/* Main Dashboard Info */}
        {!loading && !error && weather && (
          <main className="grid-main">
            {/* Left Card: Current Weather */}
            <CurrentWeather weather={weather} units={units} />

            {/* Right Cards: Metrics and Forecast */}
            <div className="right-column">
              <Forecast forecastData={forecast} units={units} />
              <WeatherMetrics weather={weather} units={units} />
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
