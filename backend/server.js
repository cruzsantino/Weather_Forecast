import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory cache
const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// Helper to clean expired cache entries
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of cache.entries()) {
    if (now - value.timestamp > CACHE_TTL) {
      cache.delete(key);
    }
  }
}, 60 * 1000); // Run cleanup every minute

// Generate deterministic mock weather data based on city name
function getDeterministicMockWeather(city, units = 'metric') {
  const cityName = city.trim();
  const normalized = cityName.toLowerCase();
  
  // Calculate a hash from the city name to make results stable
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  hash = Math.abs(hash);

  // Weather conditions lookup
  const conditions = [
    { main: 'Clear', description: 'clear sky', icon: '01d', id: 800 },
    { main: 'Clouds', description: 'few clouds', icon: '02d', id: 801 },
    { main: 'Clouds', description: 'scattered clouds', icon: '03d', id: 802 },
    { main: 'Clouds', description: 'broken clouds', icon: '04d', id: 804 },
    { main: 'Rain', description: 'light rain', icon: '10d', id: 500 },
    { main: 'Rain', description: 'moderate rain', icon: '10d', id: 501 },
    { main: 'Thunderstorm', description: 'thunderstorm with rain', icon: '11d', id: 201 },
    { main: 'Snow', description: 'light snow', icon: '13d', id: 600 },
    { main: 'Drizzle', description: 'drizzle', icon: '09d', id: 301 }
  ];

  // Select base weather profile
  const conditionIndex = hash % conditions.length;
  const condition = conditions[conditionIndex];

  // Determine base temperature in Celsius (ranging from -5 to 35)
  const baseTempC = -5 + (hash % 41); // -5 to 35
  let temp = baseTempC;

  // Convert temp if imperial
  if (units.toLowerCase() === 'imperial') {
    temp = (baseTempC * 9/5) + 32;
  }

  // Calculate metrics based on hash
  const humidity = 30 + (hash % 61); // 30% to 90%
  const pressure = 990 + (hash % 31); // 990 to 1020 hPa
  const windSpeed = 1 + (hash % 15); // 1 to 15 m/s or mph
  const windDeg = hash % 360;
  const visibility = 8000 + (hash % 2001); // 8000m to 10000m
  
  // High and low temps for the day
  const tempMin = temp - (2 + (hash % 4));
  const tempMax = temp + (2 + (hash % 4));
  const feelsLike = temp + (condition.main === 'Rain' ? -2 : 1);

  // Capitalize name
  const formattedCityName = cityName.charAt(0).toUpperCase() + cityName.slice(1);

  const sunrise = Math.floor(Date.now() / 1000) - (hash % 10000);
  const sunset = sunrise + 43200; // +12 hours

  return {
    coord: { lon: -0.1257 + (hash % 10) / 10, lat: 51.5085 + (hash % 10) / 10 },
    weather: [condition],
    base: 'stations',
    main: {
      temp: parseFloat(temp.toFixed(1)),
      feels_like: parseFloat(feelsLike.toFixed(1)),
      temp_min: parseFloat(tempMin.toFixed(1)),
      temp_max: parseFloat(tempMax.toFixed(1)),
      pressure,
      humidity,
      sea_level: pressure,
      grnd_level: pressure - 5
    },
    visibility,
    wind: { speed: parseFloat(windSpeed.toFixed(1)), deg: windDeg },
    clouds: { all: hash % 100 },
    dt: Math.floor(Date.now() / 1000),
    sys: {
      type: 1,
      id: 5091,
      country: cityName.length % 2 === 0 ? 'US' : 'GB',
      sunrise,
      sunset
    },
    timezone: 3600,
    id: 2643743 + (hash % 1000),
    name: formattedCityName,
    cod: 200,
    isMock: true
  };
}

function getDeterministicMockForecast(city, units = 'metric') {
  const cityName = city.trim();
  const baseWeather = getDeterministicMockWeather(cityName, units);
  const formattedCityName = baseWeather.name;

  let hash = 0;
  for (let i = 0; i < cityName.length; i++) {
    hash = (hash << 5) - hash + cityName.charCodeAt(i);
    hash |= 0;
  }
  hash = Math.abs(hash);

  const list = [];
  const now = new Date();
  
  // Round to the next 3 hour mark
  now.setMinutes(0, 0, 0);
  const hour = now.getHours();
  const remainder = hour % 3;
  if (remainder !== 0) {
    now.setHours(hour + (3 - remainder));
  }

  // Weather pool for forecast changes
  const forecastConditions = [
    { main: 'Clear', description: 'clear sky', icon: '01d', id: 800 },
    { main: 'Clouds', description: 'few clouds', icon: '02d', id: 801 },
    { main: 'Clouds', description: 'broken clouds', icon: '04d', id: 804 },
    { main: 'Rain', description: 'light rain', icon: '10d', id: 500 },
    { main: 'Rain', description: 'moderate rain', icon: '10d', id: 501 }
  ];

  // Generate 40 points (5 days, every 3 hours)
  for (let i = 0; i < 40; i++) {
    const forecastTime = new Date(now.getTime() + i * 3 * 60 * 60 * 1000);
    const forecastHour = forecastTime.getHours();
    
    // Simulate diurnal temperature cycle (warmer during the day, cooler at night)
    // Peak temperature at 15:00, lowest at 03:00
    const timeFactor = Math.sin(((forecastHour - 9) / 24) * 2 * Math.PI); // ranges -1 to 1
    const baseTemp = baseWeather.main.temp;
    const tempVar = timeFactor * (units.toLowerCase() === 'imperial' ? 7 : 4);
    
    // Add some random/hash variance over the days
    const dayFactor = Math.cos((i / 8) + (hash % 5)) * (units.toLowerCase() === 'imperial' ? 4 : 2.5);
    const temp = baseTemp + tempVar + dayFactor;

    // Pick condition based on time and index
    const condIdx = (hash + Math.floor(i / 3)) % forecastConditions.length;
    let cond = forecastConditions[condIdx];
    
    // Make sure night icons are correct (replace 'd' with 'n')
    const isNight = forecastHour < 6 || forecastHour > 18;
    const icon = isNight ? cond.icon.replace('d', 'n') : cond.icon;
    const condition = { ...cond, icon };

    list.push({
      dt: Math.floor(forecastTime.getTime() / 1000),
      main: {
        temp: parseFloat(temp.toFixed(1)),
        feels_like: parseFloat((temp + (isNight ? -1 : 0.5)).toFixed(1)),
        temp_min: parseFloat((temp - 1).toFixed(1)),
        temp_max: parseFloat((temp + 1).toFixed(1)),
        pressure: baseWeather.main.pressure + Math.floor(dayFactor),
        humidity: Math.min(100, Math.max(10, baseWeather.main.humidity + Math.floor(timeFactor * -10))),
        temp_kf: 0
      },
      weather: [condition],
      clouds: { all: Math.abs(Math.floor(50 + dayFactor * 10)) % 100 },
      wind: {
        speed: parseFloat(Math.max(0.5, baseWeather.wind.speed + timeFactor * 2).toFixed(1)),
        deg: (baseWeather.wind.deg + i * 5) % 360
      },
      visibility: 10000,
      pop: condition.main === 'Rain' ? 0.3 + (i % 5) * 0.15 : 0,
      dt_txt: forecastTime.toISOString().replace('T', ' ').substring(0, 19)
    });
  }

  return {
    cod: '200',
    message: 0,
    cnt: 40,
    list,
    city: {
      id: baseWeather.id,
      name: formattedCityName,
      coord: baseWeather.coord,
      country: baseWeather.sys.country,
      population: 1000000,
      timezone: baseWeather.timezone,
      sunrise: baseWeather.sys.sunrise,
      sunset: baseWeather.sys.sunset
    },
    isMock: true
  };
}

// Route: Get Current Weather
app.get('/api/weather', async (req, res) => {
  const { city, units = 'metric' } = req.query;
  
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  const cacheKey = `weather:${city.trim().toLowerCase()}:${units.trim().toLowerCase()}`;
  
  // Check Cache
  if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_TTL) {
      console.log(`[Cache Hit] Current weather for "${city}"`);
      return res.json(cached.data);
    }
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    console.log(`[Mock Fallback] No API Key. Serving mock weather for "${city}"`);
    const mockData = getDeterministicMockWeather(city, units);
    cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
    return res.json(mockData);
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`;
    console.log(`[API Call] Fetching current weather for "${city}" from OpenWeatherMap...`);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.warn(`[API Warning] OpenWeatherMap returned status ${response.status}: ${errorText}`);
      
      if (response.status === 404) {
        return res.status(404).json({ error: 'City not found' });
      }
      
      // If unauthorized (invalid key) or server error, fallback to mock data
      console.log(`[Mock Fallback] Serving mock weather due to API status ${response.status}`);
      const mockData = getDeterministicMockWeather(city, units);
      cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
      return res.json(mockData);
    }

    const data = await response.json();
    cache.set(cacheKey, { data, timestamp: Date.now() });
    return res.json(data);

  } catch (error) {
    console.error('[API Connection Error] Fallback to mock weather:', error.message);
    // Serve mock data on connection failure
    const mockData = getDeterministicMockWeather(city, units);
    cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
    return res.json(mockData);
  }
});

// Route: Get 5-Day Forecast
app.get('/api/forecast', async (req, res) => {
  const { city, units = 'metric' } = req.query;
  
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  const cacheKey = `forecast:${city.trim().toLowerCase()}:${units.trim().toLowerCase()}`;

  // Check Cache
  if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_TTL) {
      console.log(`[Cache Hit] Forecast for "${city}"`);
      return res.json(cached.data);
    }
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    console.log(`[Mock Fallback] No API Key. Serving mock forecast for "${city}"`);
    const mockData = getDeterministicMockForecast(city, units);
    cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
    return res.json(mockData);
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`;
    console.log(`[API Call] Fetching forecast for "${city}" from OpenWeatherMap...`);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.warn(`[API Warning] OpenWeatherMap returned status ${response.status}: ${errorText}`);
      
      if (response.status === 404) {
        return res.status(404).json({ error: 'City not found' });
      }

      console.log(`[Mock Fallback] Serving mock forecast due to API status ${response.status}`);
      const mockData = getDeterministicMockForecast(city, units);
      cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
      return res.json(mockData);
    }

    const data = await response.json();
    cache.set(cacheKey, { data, timestamp: Date.now() });
    return res.json(data);

  } catch (error) {
    console.error('[API Connection Error] Fallback to mock forecast:', error.message);
    const mockData = getDeterministicMockForecast(city, units);
    cache.set(cacheKey, { data: mockData, timestamp: Date.now() });
    return res.json(mockData);
  }
});

// Serve frontend static assets in production (if requested)
// We are in development mode, so we just offer API endpoints.

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`Weather Forecast Backend running on port ${PORT}`);
  console.log(`Mock mode enabled if OPENWEATHER_API_KEY is unset`);
  console.log(`===============================================`);
});
