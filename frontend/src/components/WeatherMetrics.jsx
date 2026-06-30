import React from 'react';
import { 
  HumidityIcon, 
  WindIcon, 
  PressureIcon, 
  VisibilityIcon, 
  SunriseIcon, 
  SunsetIcon 
} from './WeatherIcons';

const WeatherMetrics = ({ weather, units }) => {
  if (!weather) return null;

  const { main, wind, visibility, sys } = weather;

  // Format Sunrise / Sunset
  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--';
    // Use user locale for quick formatting
    return new Date(timestamp * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Unit calculations
  const windUnit = units === 'imperial' ? 'mph' : 'm/s';
  const visibilityDistance = visibility 
    ? (units === 'imperial' 
        ? `${(visibility / 1609.34).toFixed(1)} mi` 
        : `${(visibility / 1000).toFixed(1)} km`)
    : 'N/A';

  const metrics = [
    {
      title: 'Wind Speed',
      value: `${wind.speed} ${windUnit}`,
      subtext: `Direction: ${wind.deg}°`,
      icon: <WindIcon />
    },
    {
      title: 'Humidity',
      value: `${main.humidity}%`,
      subtext: main.humidity < 40 ? 'Dry air' : (main.humidity > 70 ? 'Humid air' : 'Comfortable'),
      icon: <HumidityIcon />
    },
    {
      title: 'Pressure',
      value: `${main.pressure} hPa`,
      subtext: main.pressure > 1013 ? 'High pressure' : 'Low pressure',
      icon: <PressureIcon />
    },
    {
      title: 'Visibility',
      value: visibilityDistance,
      subtext: visibility > 9000 ? 'Perfect clarity' : 'Partially hazy',
      icon: <VisibilityIcon />
    },
    {
      title: 'Sunrise',
      value: formatTime(sys.sunrise),
      subtext: 'Dawn',
      icon: <SunriseIcon />
    },
    {
      title: 'Sunset',
      value: formatTime(sys.sunset),
      subtext: 'Dusk',
      icon: <SunsetIcon />
    }
  ];

  return (
    <div className="glass-card">
      <h3 className="section-title">
        <span>Weather Details</span>
      </h3>
      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-card">
            <div className="metric-header">
              {metric.icon}
              <span className="metric-title">{metric.title}</span>
            </div>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-subtext">{metric.subtext}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherMetrics;
