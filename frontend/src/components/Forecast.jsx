import React from 'react';
import { WeatherIcon } from './WeatherIcons';

const Forecast = ({ forecastData, units }) => {
  if (!forecastData || !forecastData.list) return null;

  // Group the 40 forecast points (3-hour intervals) by day
  const dailyForecasts = {};
  
  forecastData.list.forEach((item) => {
    // Extract date string (YYYY-MM-DD)
    const date = item.dt_txt.split(' ')[0];
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = [];
    }
    dailyForecasts[date].push(item);
  });

  // Extract one representative forecast for each of the 5 days
  const daysList = Object.keys(dailyForecasts).map((date) => {
    const listForDay = dailyForecasts[date];
    
    // Find the entry closest to 12:00 PM (noon)
    let representative = listForDay.find((item) => item.dt_txt.includes('12:00:00'));
    
    // Fallback to the middle of the array if noon is not available (e.g. today)
    if (!representative) {
      representative = listForDay[Math.floor(listForDay.length / 2)];
    }

    // Find daily min and max temps
    let maxTemp = -Infinity;
    let minTemp = Infinity;
    listForDay.forEach((item) => {
      if (item.main.temp_max > maxTemp) maxTemp = item.main.temp_max;
      if (item.main.temp_min < minTemp) minTemp = item.main.temp_min;
    });

    return {
      date,
      dayName: new Date(representative.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
      tempMax: Math.round(maxTemp),
      tempMin: Math.round(minTemp),
      condition: representative.weather[0],
      dt: representative.dt
    };
  });

  // OpenWeatherMap usually returns 5 or 6 calendar days. We want the next 5 days.
  // If the first day is today, we can show it, but typically we want to limit to 5 days.
  const displayDays = daysList.slice(0, 5);
  const unitSymbol = units === 'imperial' ? '°' : '°';

  return (
    <div className="glass-card">
      <h3 className="section-title">
        <span>5-Day Forecast</span>
      </h3>
      <div className="forecast-container">
        {displayDays.map((day, idx) => (
          <div key={day.dt} className="forecast-row">
            <span className="forecast-day">{day.dayName}</span>
            <div className="forecast-icon">
              <WeatherIcon iconCode={day.condition.icon} style={{ width: '28px', height: '28px' }} />
            </div>
            <span className="forecast-desc">{day.condition.description}</span>
            <div className="forecast-temps">
              <span className="temp-max-val">{day.tempMax}{unitSymbol}</span>
              <span className="temp-min-val">{day.tempMin}{unitSymbol}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
