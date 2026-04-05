import React, { useState, useEffect } from 'react';
import WeatherTab from './components/WeatherTab';
import ForecastTab from './components/ForecastTab';
import IndexTab from './components/IndexTab';
import CityTab from './components/CityTab';
import SettingsTab from './components/SettingsTab';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const [currentTab, setCurrentTab] = useState('weather');
  const [theme, setTheme] = useState('dark');
  const weatherData = useWeather();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="w-full min-h-screen">
      {currentTab === 'weather' && <WeatherTab setCurrentTab={setCurrentTab} theme={theme} weatherData={weatherData} />}
      {currentTab === 'forecast' && <ForecastTab setCurrentTab={setCurrentTab} theme={theme} weatherData={weatherData} />}
      {currentTab === 'index' && <IndexTab setCurrentTab={setCurrentTab} theme={theme} weatherData={weatherData} />}
      {currentTab === 'city' && <CityTab setCurrentTab={setCurrentTab} theme={theme} weatherData={weatherData} />}
      {currentTab === 'settings' && <SettingsTab setCurrentTab={setCurrentTab} theme={theme} setTheme={setTheme} />}
    </div>
  );
}
