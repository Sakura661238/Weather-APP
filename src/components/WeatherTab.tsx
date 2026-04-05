import React from 'react';
import { getWeatherIcon, formatTime, getDayName } from '../utils/weather';

interface Props {
  setCurrentTab: (tab: string) => void;
  theme: string;
  weatherData?: any;
}

export default function WeatherTab({ setCurrentTab, theme, weatherData }: Props) {
  const locationName = weatherData?.location?.name || '定位中...';
  const { currentWeather, airQuality, forecast24h, forecast7d, geoStatus } = weatherData || {};

  // GPS status indicator
  const showGpsWarning = geoStatus?.attempted && !geoStatus?.success && geoStatus?.errorType === 'PERMISSION_DENIED';
  const isIpLocation = geoStatus?.attempted && !geoStatus?.success;

  const temp = currentWeather?.temp || '--';
  const text = currentWeather?.text || '--';
  const icon = getWeatherIcon(currentWeather?.icon || '100');
  
  const aqi = airQuality?.aqi || '--';
  const aqiCategory = airQuality?.category || '--';
  const aqiPercent = aqi !== '--' ? Math.min((parseInt(aqi) / 500) * 100, 100) : 0;
  
  const feelsLike = currentWeather?.feelsLike || '--';
  const windSpeed = currentWeather?.windSpeed || '--';
  const windDir = currentWeather?.windDir || '--';
  const humidity = currentWeather?.humidity || '--';

  const highTemp = forecast7d?.[0]?.tempMax || '--';
  const lowTemp = forecast7d?.[0]?.tempMin || '--';

  const hourlyForecast = forecast24h?.slice(0, 24) || [];
  const dailyForecast = forecast7d?.slice(0, 3) || [];

  if (weatherData?.error) {
    return (
      <div className={`min-h-[max(884px,100dvh)] flex flex-col items-center justify-center p-6 ${theme === 'dark' ? 'bg-background text-on-surface' : 'bg-blue-50 text-blue-900'}`}>
        <span className="material-symbols-outlined text-[4rem] text-error mb-4">error</span>
        <h2 className="text-xl font-bold mb-2">出错了</h2>
        <p className="text-center opacity-80 mb-6">{weatherData.error}</p>
        <button
          className="px-6 py-2 bg-primary text-on-primary rounded-full font-medium"
          onClick={() => window.location.reload()}
        >
          重试
        </button>
      </div>
    );
  }

  if (theme === 'dark') {
    return (
      <div className="bg-background text-on-surface min-h-[max(884px,100dvh)] selection:bg-primary selection:text-on-primary overflow-x-hidden">
        <div className="fixed inset-0 z-[-2] bg-[linear-gradient(180deg,#1e3a8a_0%,#020a2f_100%)]"></div>
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(254,183,0,0.15)_0%,transparent_60%)]"></div>
        <header className="bg-transparent text-blue-200 dark:text-blue-100 flex justify-between items-center w-full px-6 pt-4 pb-2 fixed top-0 z-50">
          <div className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
            <span className="material-symbols-outlined text-blue-200">location_on</span>
            <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">{locationName}</h1>
            {isIpLocation && (
              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full" title="当前使用IP定位（可能不准确），允许浏览器位置权限可获取精确GPS定位">
                IP定位
              </span>
            )}
            {showGpsWarning && (
              <span className="animate-pulse text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-full" title="GPS权限被拒绝">
                ⚠️ GPS被拒
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="hover:opacity-80 transition-opacity active:scale-95 duration-200" onClick={() => setCurrentTab('settings')}>
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>
        <main className="pt-24 pb-32 px-6 max-w-lg mx-auto flex flex-col items-center">
          <section className="relative w-full flex flex-col items-center justify-center py-12">
            <div className="absolute -top-4 -right-4 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col items-center">
              <span className="material-symbols-outlined text-[6rem] text-secondary mb-4 drop-shadow-[0px_12px_32px_rgba(254,183,0,0.3)]" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
              <div className="flex flex-col items-center">
                <span className="text-[3.5rem] font-bold tracking-[-0.04em] leading-none mb-2">{temp}&deg;C</span>
                <h2 className="text-[1.375rem] font-medium text-on-surface-variant opacity-90">{text}</h2>
                <div className="flex gap-4 mt-2 justify-center text-on-surface-variant/80 font-medium">
                  <span>H: {highTemp}&deg;</span>
                  <span>L: {lowTemp}&deg;</span>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full grid grid-cols-2 gap-4 mt-8">
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1rem] text-primary">air</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">空气质量指数 (AQI)</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{aqi}</span>
                <span className="text-[0.6875rem] font-medium text-primary">{aqiCategory}</span>
              </div>
              <div className="mt-4 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${aqiPercent}%` }}></div>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1rem] text-secondary">thermostat</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">体感温度</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{feelsLike}&deg;C</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant">与实际温度相近</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1rem] text-tertiary">airwave</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">风向风速</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{windSpeed}<span className="text-sm ml-1 font-normal opacity-70">公里/小时</span></span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant">{windDir}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1rem] text-primary-dim">humidity_percentage</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">湿度</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{humidity}%</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant">当前湿度</span>
              </div>
            </div>
          </section>
          <section className="w-full mt-12 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold tracking-tight">逐小时预报</h3>
              <span className="text-[0.6875rem] uppercase tracking-wider font-bold text-primary cursor-pointer hover:opacity-70 transition-opacity">今天</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
              {hourlyForecast.map((hour: any, index: number) => (
                <div key={index} className={`flex-shrink-0 ${index === 0 ? 'bg-blue-500/20 border border-primary/20' : 'bg-surface-container-low/40 backdrop-blur-md'} rounded-lg p-4 flex flex-col items-center gap-3`}>
                  <span className="text-[0.6875rem] font-bold opacity-70">{formatTime(hour.fxTime)}</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(hour.icon)}</span>
                  <span className="font-bold">{hour.temp}&deg;</span>
                </div>
              ))}
            </div>
          </section>
          <section className="w-full bg-surface-container-low/30 backdrop-blur-3xl rounded-xl p-6 border border-outline-variant/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold tracking-tight">7天预报</h3>
              <span className="material-symbols-outlined text-on-surface-variant">calendar_month</span>
            </div>
            <div className="space-y-6">
              {dailyForecast.map((day: any, index: number) => (
                <div key={index} className={`flex items-center justify-between ${index === 2 ? 'opacity-70' : ''}`}>
                  <span className="w-12 text-sm font-medium">{getDayName(day.fxDate)}</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(day.iconDay)}</span>
                  <div className="flex items-center gap-4 w-24 justify-end">
                    <span className="font-bold">{day.tempMax}&deg;</span>
                    <span className="text-on-surface-variant font-medium">{day.tempMin}&deg;</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3.5 text-sm font-bold text-primary bg-primary/10 rounded-lg active:scale-95 transition-all" onClick={() => setCurrentTab('forecast')}>查看详细预报</button>
          </section>
        </main>
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-blue-900/20 backdrop-blur-3xl rounded-t-[3rem] pb-safe shadow-[0px_12px_32px_rgba(116,177,255,0.08)]">
          <div className="flex flex-col items-center justify-center bg-primary/20 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('weather')}>
            <span className="material-symbols-outlined">wb_sunny</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label mt-1">天气</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('forecast')}>
            <span className="material-symbols-outlined">calendar_month</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label mt-1">预报</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('index')}>
            <span className="material-symbols-outlined">grid_view</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label mt-1">指数</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('city')}>
            <span className="material-symbols-outlined">location_city</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label mt-1">城市</span>
          </div>
        </nav>
        <div className="fixed top-1/3 left-[-10%] w-[120%] h-[120%] pointer-events-none opacity-20 z-[-1]">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent blur-[120px]"></div>
        </div>
      </div>
    );
  }

  // Light Theme
  return (
    <div className="bg-[linear-gradient(180deg,#cde5ff_0%,#f5fafc_100%)] min-h-[max(884px,100dvh)] text-on-surface pb-32 selection:bg-primary selection:text-white overflow-x-hidden font-body">
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 pt-4 pb-2 bg-transparent">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-primary">location_on</span>
          <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">{locationName}</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="active:scale-95 transition-all">
            <span className="material-symbols-outlined text-on-surface">search</span>
          </button>
          <button className="active:scale-95 transition-all" onClick={() => setCurrentTab('settings')}>
            <span className="material-symbols-outlined text-on-surface">settings</span>
          </button>
        </div>
      </header>
      <main className="pt-24 px-6 max-w-lg mx-auto flex flex-col items-center">
        <section className="relative w-full flex flex-col items-center justify-center py-12">
          <div className="absolute -top-4 -right-4 w-40 h-40 bg-secondary/10 blur-3xl rounded-full"></div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="material-symbols-outlined text-[6rem] text-secondary mb-4 drop-shadow-[0px_12px_32px_rgba(127,86,0,0.2)]" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
            <div className="flex flex-col items-center">
              <span className="text-[3.5rem] font-bold tracking-[-0.04em] leading-none mb-2">{temp}&deg;C</span>
              <h2 className="text-[1.375rem] font-medium text-on-surface-variant opacity-90">{text}</h2>
              <div className="flex gap-4 mt-2 justify-center text-on-surface-variant/80 font-medium">
                <span>H: {highTemp}&deg;</span>
                <span>L: {lowTemp}&deg;</span>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full grid grid-cols-2 gap-4 mt-8">
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1rem] text-primary">air</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">空气质量指数 (AQI)</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{aqi}</div>
              <div className="text-[0.6875rem] text-primary font-medium">{aqiCategory}</div>
            </div>
            <div className="mt-4 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${aqiPercent}%` }}></div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1rem] text-secondary">thermostat</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">体感温度</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{feelsLike}&deg;C</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium">与实际温度相近</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1rem] text-tertiary">airwave</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">风向风速</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{windSpeed} <span className="text-sm font-normal opacity-70">公里/小时</span></div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium">{windDir}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1rem] text-primary">humidity_percentage</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">湿度</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{humidity}%</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium">当前湿度</div>
            </div>
          </div>
        </section>
        <section className="w-full mt-12 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold tracking-tight">逐小时预报</h3>
            <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-primary cursor-pointer hover:opacity-70">今天</span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {hourlyForecast.map((hour: any, index: number) => (
              <div key={index} className={`flex-shrink-0 ${index === 0 ? 'bg-primary/10 border border-primary/20' : 'bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20'} rounded-lg p-4 flex flex-col items-center gap-3`}>
                <span className="text-[0.6875rem] font-bold opacity-70">{formatTime(hour.fxTime)}</span>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(hour.icon)}</span>
                <span className="font-bold">{hour.temp}&deg;</span>
              </div>
            ))}
          </div>
        </section>
        <section className="w-full bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-xl p-6 border border-outline-variant/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold tracking-tight">7天预报</h3>
            <span className="material-symbols-outlined text-on-surface-variant">calendar_month</span>
          </div>
          <div className="space-y-6">
            {dailyForecast.map((day: any, index: number) => (
              <div key={index} className={`flex items-center justify-between ${index === 2 ? 'opacity-70' : ''}`}>
                <span className="w-12 text-sm font-medium">{getDayName(day.fxDate)}</span>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(day.iconDay)}</span>
                <div className="flex items-center gap-4 w-32 justify-end">
                  <span className="font-bold text-sm">{day.tempMax}&deg;</span>
                  <div className="flex-1 h-1.5 bg-surface-container-highest rounded-full overflow-hidden relative">
                    <div className="absolute inset-y-0 left-1/4 right-1/4 bg-primary rounded-full"></div>
                  </div>
                  <span className="text-on-surface-variant font-medium text-sm">{day.tempMin}&deg;</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3.5 text-sm font-bold text-primary bg-primary/10 rounded-lg active:scale-95 transition-all" onClick={() => setCurrentTab('forecast')}>查看详细预报</button>
        </section>
      </main>
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-white/40 backdrop-blur-3xl rounded-t-[2.5rem] shadow-[0_-8px_32px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('weather')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>wb_sunny</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] font-label mt-1">天气</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('forecast')}>
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] font-label mt-1">预报</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('index')}>
          <span className="material-symbols-outlined">grid_view</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] font-label mt-1">指数</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('city')}>
          <span className="material-symbols-outlined">location_city</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] font-label mt-1">城市</span>
        </div>
      </nav>
      <div className="fixed top-1/3 left-[-10%] w-[120%] h-[120%] pointer-events-none opacity-30 z-[-1]">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-[120px]"></div>
      </div>
    </div>
  );
}
