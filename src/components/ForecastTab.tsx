import React from 'react';
import { getWeatherIcon, formatTime, getDayName } from '../utils/weather';

interface Props {
  setCurrentTab: (tab: string) => void;
  theme: string;
  weatherData?: any;
}

export default function ForecastTab({ setCurrentTab, theme, weatherData }: Props) {
  const locationName = weatherData?.location?.name || '当前位置';
  const { currentWeather, airQuality, forecast24h, forecast7d } = weatherData || {};

  const temp = currentWeather?.temp || '--';
  const text = currentWeather?.text || '--';
  const icon = getWeatherIcon(currentWeather?.icon || '100');
  
  const aqi = airQuality?.aqi || '--';
  const aqiCategory = airQuality?.category || '--';
  const aqiPercent = aqi !== '--' ? Math.min((parseInt(aqi) / 500) * 100, 100) : 0;

  const tempMax = forecast7d?.[0]?.tempMax || '--';
  const tempMin = forecast7d?.[0]?.tempMin || '--';

  const hourlyForecast = forecast24h?.slice(0, 24) || [];
  const dailyForecast = forecast7d || [];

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
      <div className="text-on-surface antialiased pb-32 min-h-[max(884px,100dvh)] bg-[radial-gradient(circle_at_top_right,#33005b_0%,#020a2f_60%)]">
        <header className="bg-transparent text-blue-200 dark:text-blue-100 flex justify-between items-center w-full px-6 pt-4 pb-2 fixed top-0 z-50">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-50">location_on</span>
            <h1 className="text-[1.5rem] font-medium tracking-tight font-headline text-blue-50">{locationName}</h1>
          </div>
          <button className="hover:opacity-80 transition-opacity active:scale-95 duration-200" onClick={() => setCurrentTab('settings')}>
            <span className="material-symbols-outlined text-blue-100">settings</span>
          </button>
        </header>
        <main className="pt-24 px-6 max-w-2xl mx-auto space-y-8">
          <section className="text-center relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -z-10"></div>
            <div className="flex flex-col items-center">
              <span className="material-symbols-outlined text-[120px] text-secondary drop-shadow-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
              <div className="text-[3.5rem] font-bold tracking-[-0.04em] font-headline mt-2 leading-none">{temp}&deg;</div>
              <p className="text-on-surface-variant text-[1.375rem] font-medium mt-1">{text}</p>
              <div className="flex gap-4 mt-2">
                <p className="text-label-sm uppercase tracking-wider font-bold text-on-surface-variant">高: {tempMax}&deg;</p>
                <p className="text-label-sm uppercase tracking-wider font-bold text-on-surface-variant">低: {tempMin}&deg;</p>
              </div>
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant px-2">24小时预报</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6">
              {hourlyForecast.map((hour: any, index: number) => (
                <div key={index} className="bg-[rgba(19,33,86,0.4)] backdrop-blur-[24px] flex-shrink-0 w-20 py-5 rounded-xl flex flex-col items-center gap-3 border border-outline-variant/15">
                  <span className="text-[0.6875rem] font-bold uppercase text-on-surface-variant">{index === 0 ? '现在' : formatTime(hour.fxTime)}</span>
                  <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(hour.icon)}</span>
                  <span className="text-lg font-bold">{hour.temp}&deg;</span>
                </div>
              ))}
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant px-2">7日天气预报</h2>
            <div className="bg-[rgba(19,33,86,0.4)] backdrop-blur-[24px] rounded-xl overflow-hidden border border-outline-variant/15 p-4 space-y-6">
              {dailyForecast.map((day: any, index: number) => {
                const date = new Date(day.fxDate);
                const monthDay = `${date.getMonth() + 1}月${date.getDate()}日`;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="w-16">
                      <p className="text-[0.875rem] font-bold">{getDayName(day.fxDate)}</p>
                      <p className="text-[0.6875rem] text-on-surface-variant font-medium">{monthDay}</p>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(day.iconDay)}</span>
                    <div className="flex items-center gap-4 w-40">
                      <span className="text-sm font-medium w-6 text-on-surface-variant">{day.tempMin}&deg;</span>
                      <div className="flex-grow h-1.5 bg-surface-container-highest rounded-full overflow-hidden relative">
                        <div className="absolute inset-y-0 left-1/4 right-1/4 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                      </div>
                      <span className="text-sm font-bold w-6">{day.tempMax}&deg;</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <section className="grid grid-cols-2 gap-4">
            <div className="bg-[rgba(19,33,86,0.4)] backdrop-blur-[24px] p-5 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
              <div className="flex items-center gap-2 opacity-70">
                <span className="material-symbols-outlined text-sm">air</span>
                <span className="text-[0.6875rem] uppercase tracking-wider font-bold">空气质量</span>
              </div>
              <div className="text-xl font-bold">{aqi} - {aqiCategory}</div>
              <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden mt-auto">
                <div className="h-full bg-primary rounded-full" style={{ width: `${aqiPercent}%` }}></div>
              </div>
            </div>
            <div className="bg-[rgba(19,33,86,0.4)] backdrop-blur-[24px] p-5 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
              <div className="flex items-center gap-2 opacity-70">
                <span className="material-symbols-outlined text-sm">wb_sunny</span>
                <span className="text-[0.6875rem] uppercase tracking-wider font-bold">紫外线指数</span>
              </div>
              <div className="text-xl font-bold">{forecast7d?.[0]?.uvIndex || '--'}</div>
              <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden mt-auto">
                <div className="w-1/2 h-full bg-secondary rounded-full"></div>
              </div>
            </div>
          </section>
        </main>
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-blue-900/20 backdrop-blur-3xl shadow-[0px_12px_32px_rgba(116,177,255,0.08)] rounded-t-xl">
          <div className="flex flex-col items-center justify-center text-blue-200/50 px-5 py-2 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setCurrentTab('weather')}>
            <span className="material-symbols-outlined">wb_sunny</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">天气</span>
          </div>
          <div className="flex flex-col items-center justify-center bg-blue-500/20 text-blue-50 rounded-full px-5 py-2 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setCurrentTab('forecast')}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">预报</span>
          </div>
          <div className="flex flex-col items-center justify-center text-blue-200/50 px-5 py-2 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setCurrentTab('index')}>
            <span className="material-symbols-outlined">grid_view</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">指数</span>
          </div>
          <div className="flex flex-col items-center justify-center text-blue-200/50 px-5 py-2 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setCurrentTab('city')}>
            <span className="material-symbols-outlined">location_city</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">城市</span>
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="text-on-surface antialiased pb-32 font-body min-h-[max(884px,100dvh)] bg-[radial-gradient(circle_at_top_right,#cde5ff_0%,#f5fafc_60%)]">
      <header className="bg-transparent text-on-surface flex justify-between items-center w-full px-6 pt-4 pb-2 fixed top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">location_on</span>
          <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">{locationName}</h1>
        </div>
        <button className="hover:bg-surface-container-high p-2 rounded-full transition-colors active:scale-95 duration-200" onClick={() => setCurrentTab('settings')}>
          <span className="material-symbols-outlined text-on-surface-variant">settings</span>
        </button>
      </header>
      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-8">
        <section className="text-center relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 blur-[80px] rounded-full -z-10"></div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-[120px] text-secondary drop-shadow-xl" style={{ fontVariationSettings: "'FILL' 1" }}>wb_sunny</span>
            <div className="text-[3.5rem] font-bold tracking-[-0.04em] font-headline mt-2 leading-none">18&deg;</div>
            <p className="text-on-surface-variant text-[1.375rem] font-medium mt-1">晴空</p>
            <div className="flex gap-4 mt-2">
              <p className="text-xs uppercase tracking-wider font-bold text-on-surface-variant">高: 22&deg;</p>
              <p className="text-xs uppercase tracking-wider font-bold text-on-surface-variant">低: 14&deg;</p>
            </div>
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant px-2">24小时预报</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6">
            {hourlyForecast.map((hour: any, index: number) => (
              <div key={index} className="bg-[rgba(234,239,241,0.4)] backdrop-blur-[24px] flex-shrink-0 w-20 py-5 rounded-xl flex flex-col items-center gap-3 border border-outline-variant/30">
                <span className="text-[0.6875rem] font-bold uppercase text-on-surface-variant">{index === 0 ? '现在' : formatTime(hour.fxTime)}</span>
                <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(hour.icon)}</span>
                <span className="text-lg font-bold">{hour.temp}&deg;</span>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant px-2">7日天气预报</h2>
          <div className="bg-[rgba(234,239,241,0.4)] backdrop-blur-[24px] rounded-2xl overflow-hidden border border-outline-variant/30 p-4 space-y-6">
            {dailyForecast.map((day: any, index: number) => {
              const date = new Date(day.fxDate);
              const monthDay = `${date.getMonth() + 1}月${date.getDate()}日`;
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="w-20">
                    <p className="text-[0.875rem] font-bold">{getDayName(day.fxDate)}</p>
                    <p className="text-[0.6875rem] text-on-surface-variant font-medium">{monthDay}</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{getWeatherIcon(day.iconDay)}</span>
                  <div className="flex items-center gap-4 w-40">
                    <span className="text-sm font-medium w-6 text-on-surface-variant">{day.tempMin}&deg;</span>
                    <div className="flex-grow h-1.5 bg-surface-container-highest rounded-full overflow-hidden relative">
                      <div className="absolute inset-y-0 left-1/4 right-1/4 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                    </div>
                    <span className="text-sm font-bold w-6">{day.tempMax}&deg;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-[rgba(234,239,241,0.4)] backdrop-blur-[24px] p-5 rounded-2xl border border-outline-variant/30 flex flex-col gap-2">
            <div className="flex items-center gap-2 opacity-70">
              <span className="material-symbols-outlined text-sm">air</span>
              <span className="text-[0.6875rem] uppercase tracking-wider font-bold">空气质量</span>
            </div>
            <div className="text-xl font-bold">{aqi} - {aqiCategory}</div>
            <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden mt-auto">
              <div className="h-full bg-primary rounded-full" style={{ width: `${aqiPercent}%` }}></div>
            </div>
          </div>
          <div className="bg-[rgba(234,239,241,0.4)] backdrop-blur-[24px] p-5 rounded-2xl border border-outline-variant/30 flex flex-col gap-2">
            <div className="flex items-center gap-2 opacity-70">
              <span className="material-symbols-outlined text-sm">wb_sunny</span>
              <span className="text-[0.6875rem] uppercase tracking-wider font-bold">紫外线指数</span>
            </div>
            <div className="text-xl font-bold">{forecast7d?.[0]?.uvIndex || '--'}</div>
            <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden mt-auto">
              <div className="w-1/2 h-full bg-secondary rounded-full"></div>
            </div>
          </div>
        </section>
      </main>
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-surface/70 backdrop-blur-3xl border-t border-outline-variant/20">
        <div className="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-container-high transition-colors rounded-xl cursor-pointer" onClick={() => setCurrentTab('weather')}>
          <span className="material-symbols-outlined">wb_sunny</span>
          <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">天气</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-2xl px-6 py-2 active:scale-95 transition-transform cursor-pointer" onClick={() => setCurrentTab('forecast')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
          <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">预报</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-container-high transition-colors rounded-xl cursor-pointer" onClick={() => setCurrentTab('index')}>
          <span className="material-symbols-outlined">grid_view</span>
          <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">指数</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-container-high transition-colors rounded-xl cursor-pointer" onClick={() => setCurrentTab('city')}>
          <span className="material-symbols-outlined">location_city</span>
          <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold font-label">城市</span>
        </div>
      </nav>
    </div>
  );
}
