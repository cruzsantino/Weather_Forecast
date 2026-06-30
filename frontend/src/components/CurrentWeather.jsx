import React from 'react';
import { WeatherIcon, LocationIcon } from './WeatherIcons';

const CurrentWeather = ({ weather, units }) => {
  if (!weather) return null;

  const { name, sys, main, weather: condArray, isMock } = weather;
  const temp = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);
  const tempMin = Math.round(main.temp_min);
  const tempMax = Math.round(main.temp_max);
  const condition = condArray[0];
  
  const unitSymbol = units === 'imperial' ? '°F' : '°C';

  return (
    <div className="glass-card current-card">
      <div className="current-top">
        <div className="city-name">
          <LocationIcon style={{ marginRight: '4px', color: '#38bdf8' }} />
          <span>{name}</span>
          {sys.country && <span className="country-badge">{sys.country}</span>}
        </div>
        
        <div className="weather-desc">
          <span>{condition.description}</span>
          {isMock && <span className="mock-badge">Demo Data</span>}
        </div>
      </div>

      <div className="current-middle">
        <div className="temp-display">
          {temp}
          <span className="temp-unit-symbol">{unitSymbol}</span>
        </div>
        
        <div className="weather-icon-large">
          <WeatherIcon iconCode={condition.icon} style={{ width: '100px', height: '100px' }} />
        </div>
      </div>

      <div className="current-bottom">
        <div className="temp-range-item">
          <span className="temp-range-label">High</span>
          <span className="temp-range-val">{tempMax}{unitSymbol}</span>
        </div>
        
        <div className="temp-range-item">
          <span className="temp-range-label">Feels Like</span>
          <span className="temp-range-val">{feelsLike}{unitSymbol}</span>
        </div>

        <div className="temp-range-item">
          <span className="temp-range-label">Low</span>
          <span className="temp-range-val">{tempMin}{unitSymbol}</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
