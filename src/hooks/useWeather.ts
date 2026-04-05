import { useState, useEffect, useCallback } from 'react';

export interface Location {
  lat: number;
  lon: number;
  name: string;
}

export interface GeolocationStatus {
  attempted: boolean;
  success: boolean;
  errorType?: string;
  errorMessage?: string;
}

export function useWeather() {
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [geoStatus, setGeoStatus] = useState<GeolocationStatus>({ attempted: false, success: false });

  const [currentWeather, setCurrentWeather] = useState<any>(null);
  const [airQuality, setAirQuality] = useState<any>(null);
  const [forecast7d, setForecast7d] = useState<any>(null);
  const [forecast24h, setForecast24h] = useState<any>(null);
  const [indices, setIndices] = useState<any>(null);

  useEffect(() => {
    const getLocationFromIP = async () => {
      try {
        let ipData: any = null;

        try {
          const res = await fetch('https://ip.useragentinfo.com/json');
          if (res.ok) {
            ipData = await res.json();
            if (ipData && ipData.lat && ipData.lon) {
              console.log('IP location from useragentinfo:', ipData);
              return {
                lat: parseFloat(ipData.lat),
                lon: parseFloat(ipData.lon),
                cityName: ipData.city || ipData.province || '未知位置'
              };
            }
          }
        } catch (e) {
          console.log('useragentinfo failed, trying next method');
        }

        try {
          const res = await fetch('http://ip-api.com/json/?lang=zh-CN&fields=status,message,country,regionName,city,lat,lon,query');
          if (res.ok) {
            ipData = await res.json();
            if (ipData && ipData.status === 'success' && ipData.lat && ipData.lon) {
              console.log('IP location from ip-api:', ipData);
              return {
                lat: ipData.lat,
                lon: ipData.lon,
                cityName: ipData.city || ipData.regionName || '未知位置'
              };
            }
          }
        } catch (e) {
          console.log('ip-api failed, trying next method');
        }

        const ipRes = await fetch('https://ipinfo.io/json');
        ipData = await ipRes.json();
        if (ipData && ipData.loc) {
          const [latStr, lonStr] = ipData.loc.split(',');
          console.log('IP location from ipinfo:', ipData);
          return {
            lat: parseFloat(latStr),
            lon: parseFloat(lonStr),
            cityName: ipData.city || '未知位置'
          };
        }
      } catch (e) {
        console.error('All IP Geolocation methods failed', e);
      }
      return null;
    };

    const lookupCityName = async (lon: number, lat: number): Promise<string> => {
      try {
        // QWeather City Lookup API with lang=zh - returns Chinese city names directly
        const res = await fetch(`/api/city/lookup?location=${lon},${lat}`);
        let data = await res.json();

        if (data.code === '200' && data.location && data.location.length > 0) {
          const city = data.location[0];
          console.log('✅ City lookup success:', city);
          return city.name || '未知位置';
        }

        console.log('⚠️ Trying reversed coordinates...');
        const res2 = await fetch(`/api/city/lookup?location=${lat},${lon}`);
        data = await res2.json();

        if (data.code === '200' && data.location && data.location.length > 0) {
          const city = data.location[0];
          console.log('✅ City lookup success (reversed):', city);
          return city.name || '未知位置';
        }

        console.warn('⚠️ City lookup failed for both formats');
      } catch (err: any) {
        console.error('❌ City lookup error:', err.message);
      }
      return null;
    };

    const getLocation = async () => {
      setLoading(true);
      console.log('🚀 Starting location acquisition...');

      // Method 1: Browser Geolocation API (most accurate - uses GPS/WiFi/cell towers)
      if (navigator.geolocation) {
        console.log('✅ Browser Geolocation API is available, requesting position...');
        setGeoStatus({ attempted: true, success: false });

        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              resolve,
              (error) => {
                console.error('❌ Geolocation error:', error.code, error.message);

                switch(error.code) {
                  case error.PERMISSION_DENIED:
                    reject(new Error('PERMISSION_DENIED'));
                    break;
                  case error.POSITION_UNAVAILABLE:
                    reject(new Error('POSITION_UNAVAILABLE'));
                    break;
                  case error.TIMEOUT:
                    reject(new Error('TIMEOUT'));
                    break;
                  default:
                    reject(new Error(`UNKNOWN_ERROR: ${error.message}`));
                    break;
                }
              },
              {
                enableHighAccuracy: true,
                timeout: 30000,
                maximumAge: 0
              }
            );
          });

          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          console.log('📍 GPS position obtained:', { lat, lon, accuracy: position.coords.accuracy + ' meters' });

          setGeoStatus({ attempted: true, success: true });

          const chineseName = await lookupCityName(lon, lat);

          setLocation({
            lat,
            lon,
            name: chineseName || '当前位置'
          });
          console.log('✅✅✅ SUCCESS! Location from browser GPS:', { lat, lon, name: chineseName || '当前位置' });
          return;
        } catch (geoErr: any) {
          console.warn('⚠️⚠️⚠️ Browser geolocation FAILED:', geoErr.message);
          const errorType = geoErr.message.split(':')[0];

          setGeoStatus({
            attempted: true,
            success: false,
            errorType,
            errorMessage: geoErr.message
          });

          if (errorType === 'PERMISSION_DENIED') {
            setError('📍 位置权限被拒绝。请点击浏览器地址栏左侧的🔒或位置图标 → 选择"允许" → 刷新页面');
          } else if (errorType === 'TIMEOUT') {
            console.warn('⚠️ GPS timeout (30s), falling back to IP location...');
          } else {
            console.warn('⚠️ GPS unavailable:', errorErr.message);
          }
        }
      } else {
        console.warn('❌ Browser Geolocation API NOT available in this browser');
        setGeoStatus({ attempted: true, success: false, errorType: 'NOT_AVAILABLE', errorMessage: 'Geolocation not supported' });
      }

      // Method 2: IP-based Geolocation (fallback)
      console.log('📍 Trying IP-based geolocation...');
      const ipData = await getLocationFromIP();

      if (ipData && ipData.lat && ipData.lon) {
        // Use QWeather City Lookup to get accurate Chinese city name from coordinates
        const chineseName = await lookupCityName(ipData.lon, ipData.lat);

        setLocation({
          lat: ipData.lat,
          lon: ipData.lon,
          name: chineseName || ipData.cityName
        });
        console.log('📍 Location from IP + QWeather City Lookup:', { lat: ipData.lat, lon: ipData.lon, name: chineseName || ipData.cityName });
        return;
      }

      setError('无法获取位置信息');
      console.log('❌ All location methods failed');
    };

    getLocation();
  }, []);

  const searchCity = useCallback(async (cityName: string) => {
    try {
      const res = await fetch(`/api/city/lookup?location=${encodeURIComponent(cityName)}`);
      const data = await res.json();

      if (data.code === '200' && data.location && data.location.length > 0) {
        const city = data.location[0];
        const newLocation = {
          lat: parseFloat(city.lat),
          lon: parseFloat(city.lon),
          name: city.name || cityName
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

  useEffect(() => {
    if (!location) return;

    const fetchAllData = async () => {
      setLoading(true);
      const locStr = `${location.lon},${location.lat}`;

      try {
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

        if (nowData.error) throw new Error(nowData.error);
        if (f7dData.error) throw new Error(f7dData.error);
        if (f24hData.error) throw new Error(f24hData.error);

        if (nowData.code === '200') setCurrentWeather(nowData.now);
        if (f7dData.code === '200') setForecast7d(f7dData.daily);
        if (f24hData.code === '200') setForecast24h(f24hData.hourly);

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
    searchCity,
    geoStatus
  };
}
