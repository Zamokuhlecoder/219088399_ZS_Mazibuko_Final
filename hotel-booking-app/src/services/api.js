import axios from 'axios';

const FAKESTORE = 'https://fakestoreapi.com/products';
const OPENWEATHER = 'https://api.openweathermap.org/data/2.5/weather';
const GEOCODE = 'http://api.openweathermap.org/geo/1.0/direct';
let OPENWEATHER_KEY = ''; 

try {
  
  const local = require('./openweather.local');
  if (local && local.OPENWEATHER_KEY) {
    OPENWEATHER_KEY = local.OPENWEATHER_KEY;
  }
} catch (e) {
  
}

export const fetchDeals = async () => {
  const res = await axios.get(FAKESTORE);
  return res.data;
};

export const fetchCoordinatesForCity = async (city) => {
  if (!OPENWEATHER_KEY) {
    console.warn('OpenWeather API key not set. Create src/services/openweather.local.js with your key.');
    return null;
  }
  try {
    const q = typeof city === 'string' ? city : '';
    const res = await axios.get(GEOCODE, { params: { q, limit: 1, appid: OPENWEATHER_KEY } });
    if (res.data && res.data.length > 0) {
      const loc = res.data[0];
      return { lat: loc.lat, lon: loc.lon, name: loc.name, country: loc.country };
    }
    return null;
  } catch (e) {
    if (e.response) console.warn('Geocoding failed:', e.response.status, e.response.data);
    else console.warn('Geocoding error', e.message || e);
    return null;
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  if (!OPENWEATHER_KEY) {
    console.warn('OpenWeather API key not set. Create src/services/openweather.local.js with your key.');
    return null;
  }
  try {
    const res = await axios.get(OPENWEATHER, { params: { lat, lon, appid: OPENWEATHER_KEY, units: 'metric' } });
    const d = res.data;
    if (!d || !d.main) return null;
    return { temp: d.main.temp, description: d.weather && d.weather[0] ? d.weather[0].description : '', icon: d.weather && d.weather[0] ? d.weather[0].icon : null };
  } catch (e) {
    if (e.response) console.warn('Weather by coords failed:', e.response.status, e.response.data);
    else console.warn('Weather by coords error', e.message || e);
    return null;
  }
};

export const fetchWeatherForCity = async (city) => {
  
  try {
    if (!OPENWEATHER_KEY) {
      console.warn('OpenWeather API key not set. Create src/services/openweather.local.js with your key.');
      return null;
    }
    const coords = await fetchCoordinatesForCity(city);
    if (coords) {
      const w = await fetchWeatherByCoords(coords.lat, coords.lon);
      if (w) return w;
    }
    
    const res = await axios.get(OPENWEATHER, { params: { q: city, appid: OPENWEATHER_KEY, units: 'metric' } });
    const d = res.data;
    if (!d || !d.main) return null;
    return { temp: d.main.temp, description: d.weather && d.weather[0] ? d.weather[0].description : '', icon: d.weather && d.weather[0] ? d.weather[0].icon : null };
  } catch (e) {
    if (e.response) console.warn('Weather fetch failed, status:', e.response.status, e.response.data);
    else console.warn('Weather fetch failed', e.message || e);
    return null;
  }
};