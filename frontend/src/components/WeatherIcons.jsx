import React from 'react';

// General wrapper for custom weather icons
export const WeatherIcon = ({ iconCode, className = "w-full h-full", ...props }) => {
  const code = iconCode ? iconCode.replace('09d', '10d').replace('09n', '10n') : '01d'; // group rain / drizzle

  switch (code) {
    case '01d': // Clear day (Sun)
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <circle cx="12" cy="12" r="5" fill="#fdb813" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" 
                stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '01n': // Clear night (Moon)
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
        </svg>
      );
    case '02d': // Few clouds day
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <circle cx="17" cy="14" r="4" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 14H7a4 4 0 1 1 1.73-7.6A6 6 0 1 1 17 10h1a4 4 0 0 1 0 8h-5v-4z" fill="#94a3b8" />
          <circle cx="9" cy="8" r="3" fill="#fdb813" />
        </svg>
      );
    case '02n': // Few clouds night
    case '03d':
    case '03n':
    case '04d':
    case '04n': // Clouds
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M18 10a5 5 0 0 0-9.53-2.12A4 4 0 0 0 5 12a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4 4 4 0 0 0-4-4z" 
                fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );
    case '09d':
    case '09n':
    case '10d': // Rain day
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M18 10a5 5 0 0 0-9.53-2.12A4 4 0 0 0 5 12a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4 4 4 0 0 0-4-4z" 
                fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
          <path d="M8 18v2M12 18v2M16 18v2" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '10n': // Rain night
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M18 10a5 5 0 0 0-9.53-2.12A4 4 0 0 0 5 12a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4 4 4 0 0 0-4-4z" 
                fill="#475569" stroke="#334155" strokeWidth="1.5" />
          <path d="M8 18v2M12 18v2M16 18v2" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '11d':
    case '11n': // Thunderstorm
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M18 10a5 5 0 0 0-9.53-2.12A4 4 0 0 0 5 12a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4 4 4 0 0 0-4-4z" 
                fill="#475569" stroke="#334155" strokeWidth="1.5" />
          <path d="M13 16l-2 3h3l-2 3" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case '13d':
    case '13n': // Snow
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M18 10a5 5 0 0 0-9.53-2.12A4 4 0 0 0 5 12a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4 4 4 0 0 0-4-4z" 
                fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="8" cy="18" r="1" fill="#38bdf8" />
          <circle cx="12" cy="19" r="1.2" fill="#38bdf8" />
          <circle cx="16" cy="18" r="1" fill="#38bdf8" />
        </svg>
      );
    case '50d':
    case '50n': // Mist / Fog
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <path d="M4 10h16M6 14h12M8 18h8M4 6h16" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} {...props}>
          <circle cx="12" cy="12" r="5" fill="#fdb813" />
        </svg>
      );
  }
};

// UI Metric Icons
export const SearchIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" className={className}>
    <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const DropdownIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" className={className}>
    <polyline points="6 9 12 15 18 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const HumidityIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const WindIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" 
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PressureIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 6v6l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const VisibilityIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const SunriseIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <path d="M17 18a5 5 0 0 0-10 0M2 20h20M12 2v8M12 2l-3 3M12 2l3 3M4.22 10.22l1.42 1.42M18.36 11.64l1.42-1.42" 
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SunsetIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <path d="M17 18a5 5 0 0 0-10 0M2 20h20M12 10V2M12 10l-3-3M12 10l3-3M4.22 10.22l1.42 1.42M18.36 11.64l1.42-1.42" 
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const TrashIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" className={className}>
    <polyline points="3 6 5 6 21 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ClockIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" className={className}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="12 6 12 12 16 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LocationIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" className={className}>
    <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="10" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const UVIcon = ({ className = "icon-stroke" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className}>
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" 
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
