import { useState, useEffect, useCallback } from 'react';

export interface Location {
  lat: number;
  lon: number;
  name: string;
}

export function useWeather() {
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [manualCity, setManualCity] = useState<string>('');

  // Weather data states
  const [currentWeather, setCurrentWeather] = useState<any>(null);
  const [airQuality, setAirQuality] = useState<any>(null);
  const [forecast7d, setForecast7d] = useState<any>(null);
  const [forecast24h, setForecast24h] = useState<any>(null);
  const [indices, setIndices] = useState<any>(null);

  // Get user location - improved version
  useEffect(() => {
    const getLocationFromIP = async () => {
      try {
        // Try multiple IP geolocation services for better reliability
        let ipData: any = null;

        // Method 1: ip-api.com (free, no key needed)
        try {
          const res = await fetch('http://ip-api.com/json/?lang=zh-CN');
          if (res.ok) {
            ipData = await res.json();
            if (ipData && ipData.lat && ipData.lon) {
              console.log('IP location from ip-api:', ipData);
              return ipData;
            }
          }
        } catch (e) {
          console.log('ip-api failed, trying next method');
        }

        // Method 2: ipinfo.io (backup)
        const ipRes = await fetch('https://ipinfo.io/json');
        ipData = await ipRes.json();
        if (ipData && ipData.loc) {
          const [latStr, lonStr] = ipData.loc.split(',');
          ipData.lat = parseFloat(latStr);
          ipData.lon = parseFloat(lonStr);
          ipData.cityName = ipData.city || '未知位置';
          console.log('IP location from ipinfo:', ipData);
          return ipData;
        }
      } catch (e) {
        console.error('All IP Geolocation methods failed', e);
      }
      return null;
    };

    const lookupCityName = async (lon: number, lat: number): Promise<string> => {
      try {
        const res = await fetch(`/api/city/lookup?location=${lon},${lat}`);
        const data = await res.json();

        if (data.code === '200' && data.location && data.location.length > 0) {
          return data.location[0].name;
        }
      } catch (err) {
        console.error('Failed to lookup city name', err);
      }
      return '未知位置';
    };

    const getLocation = async () => {
      setLoading(true);

      // Method 1: Browser Geolocation API
      if (navigator.geolocation) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              resolve,
              reject,
              {
                enableHighAccuracy: true,
                timeout: 8000,
                maximumAge: 300000 // Cache location for 5 minutes
              }
            );
          });

          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const name = await lookupCityName(lon, lat);

          setLocation({ lat, lon, name });
          console.log('Location from browser geolocation:', { lat, lon, name });
          return;
        } catch (geoErr: any) {
          console.warn('Browser geolocation failed:', geoErr.message);
          // Continue to fallback methods
        }
      }

      // Method 2: IP-based Geolocation
      console.log('Trying IP-based geolocation...');
      const ipData = await getLocationFromIP();

      if (ipData && ipData.lat && ipData.lon) {
        const name = ipData.cityName || await lookupCityName(ipData.lon, ipData.lat);
        setLocation({ lat: ipData.lat, lon: ipData.lon, name });
        console.log('Location from IP geolocation:', { lat: ipData.lat, lon: ipData.lon, name });
        return;
      }

      // Method 3: Default location (Shanghai)
      setLocation({ lat: 31.2304, lon: 121.4737, name: '上海' });
      setError('无法获取位置信息，已使用默认城市（上海）');
      console.log('Using default location: Shanghai');
    };

    getLocation();
  }, []);

  // Manual city search function
  const searchCity = useCallback(async (cityName: string) => {
    try {
      setManualCity(cityName);
      const res = await fetch(`/api/city/lookup?location=${encodeURIComponent(cityName)}`);
      const data = await res.json();

      if (data.code === '200' && data.location && data.location.length > 0) {
        const city = data.location[0];
        const newLocation = {
          lat: parseFloat(city.lat),
          lon: parseFloat(city.lon),
          name: city.name
        };
        setLocation(newLocation);
        setError(null);
        return newLocation;
      } else {
        throw new Error(`未找到城市 "${cityName}"`);
      }
    } catch (err: any) {
      setError(err.message || '搜索城市失败');
      throw err;
    }
  }, []);

  // Fetch weather data when location changes
  useEffect(() => {
    if (!location) return;

    const fetchAllData = async () => {
      setLoading(true);
      const locStr = `${location.lon},${location.lat}`;

      try {
        // Core weather data (required) - these must succeed
        const [nowRes, f7dRes, f24hRes] = await Promise.all([
          fetch(`/api/weather/now?location=${locStr}`),
          fetch(`/api/weather/7d?location=${locStr}`),
          fetch(`/api/weather/24h?location=${locStr}`)
        ]);

        const [nowData, f7dData, f24hData] = await Promise.all([
          nowRes.json(),
          f7dRes.json(),
          f24hRes.json()
        ]);

        // Check for critical API errors
        if (nowData.error) throw new Error(nowData.error);
        if (f7dData.error) throw new Error(f7dData.error);
        if (f24hData.error) throw new Error(f24hData.error);

        // Set core data
        if (nowData.code === '200') setCurrentWeather(nowData.now);
        if (f7dData.code === '200') setForecast7d(f7dData.daily);
        if (f24hData.code === '200') setForecast24h(f24hData.hourly);

        // Optional data - air quality and indices (may not be available in free tier)
        try {
          const airRes = await fetch(`/api/air/now?location=${locStr}`);
          const airData = await airRes.json();
          if (airData.code === '200') setAirQuality(airData.now);
          else console.warn('Air quality data not available:', airData);
        } catch (airErr: any) {
          console.warn('Failed to fetch air quality (optional):', airErr.message);
        }

        try {
          const indRes = await fetch(`/api/indices/1d?location=${locStr}`);
          const indData = await indRes.json();
          if (indData.code === '200') setIndices(indData.daily);
          else console.warn('Indices data not available:', indData);
        } catch (indErr: any) {
          console.warn('Failed to fetch indices (optional):', indErr.message);
        }

      } catch (err: any) {
        console.error('Failed to fetch weather data:', err);
        setError(err.message || '获取天气数据失败');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [location]);

  return {
    location,
    setLocation,
    loading,
    error,
    currentWeather,
    airQuality,
    forecast7d,
    forecast24h,
    indices,
    searchCity
  };
}
