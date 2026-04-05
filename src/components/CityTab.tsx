import React, { useState, useEffect } from 'react';

interface Props {
  setCurrentTab: (tab: string) => void;
  theme: string;
  weatherData?: any;
}

interface SavedCity {
  lat: number;
  lon: number;
  name: string;
}

export default function CityTab({ setCurrentTab, theme, weatherData }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [savedCities, setSavedCities] = useState<SavedCity[]>([]);
  const [cityWeather, setCityWeather] = useState<Record<string, any>>({});

  const currentLocation = weatherData?.location;

  // Load saved cities from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedCities');
    if (saved) {
      try {
        setSavedCities(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved cities', e);
      }
    }
  }, []);

  // Fetch weather for saved cities
  useEffect(() => {
    const fetchCityWeather = async () => {
      const newCityWeather: Record<string, any> = {};
      for (const city of savedCities) {
        try {
          const res = await fetch(`/api/weather/now?location=${city.lon},${city.lat}`);
          const data = await res.json();
          if (data.code === '200') {
            newCityWeather[`${city.lat},${city.lon}`] = data.now;
          }
        } catch (e) {
          console.error(`Failed to fetch weather for ${city.name}`, e);
        }
      }
      setCityWeather(newCityWeather);
    };

    if (savedCities.length > 0) {
      fetchCityWeather();
    }
  }, [savedCities]);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(`/api/city/lookup?location=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.code === '200' && data.location) {
        setSearchResults(data.location);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Search failed', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddCity = (city: any) => {
    const newCity = {
      lat: parseFloat(city.lat),
      lon: parseFloat(city.lon),
      name: city.name,
    };

    // Check if already saved
    if (!savedCities.some(c => c.lat === newCity.lat && c.lon === newCity.lon)) {
      const updatedCities = [...savedCities, newCity];
      setSavedCities(updatedCities);
      localStorage.setItem('savedCities', JSON.stringify(updatedCities));
    }

    setSearchQuery('');
    setSearchResults([]);
  };

  const handleRemoveCity = (e: React.MouseEvent, lat: number, lon: number) => {
    e.stopPropagation();
    const updatedCities = savedCities.filter(c => c.lat !== lat || c.lon !== lon);
    setSavedCities(updatedCities);
    localStorage.setItem('savedCities', JSON.stringify(updatedCities));
  };

  const handleSelectCity = (lat: number, lon: number, name: string) => {
    if (weatherData?.setLocation) {
      weatherData.setLocation({ lat, lon, name });
      setCurrentTab('weather');
    }
  };

  if (theme === 'dark') {
    return (
      <div className="bg-background text-on-surface min-h-[max(884px,100dvh)] selection:bg-primary selection:text-on-primary overflow-x-hidden">
        <div className="fixed inset-0 z-[-2] bg-[linear-gradient(180deg,#1e3a8a_0%,#020a2f_100%)]"></div>
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(254,183,0,0.15)_0%,transparent_60%)]"></div>
        <header className="bg-transparent text-blue-200 dark:text-blue-100 flex justify-between items-center w-full px-6 pt-4 pb-2 fixed top-0 z-50">
          <div className="flex items-center gap-2">
            <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">城市管理</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:opacity-80 transition-opacity active:scale-95 duration-200" onClick={() => setCurrentTab('settings')}>
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>
        <main className="pt-24 pb-32 px-6 max-w-lg mx-auto flex flex-col items-center">
          <div className="w-full relative mb-8 z-20">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
            <input 
              type="text" 
              placeholder="搜索城市..." 
              value={searchQuery}
              onChange={handleSearch}
              className="w-full bg-surface-container-high/40 backdrop-blur-md border border-outline-variant/20 rounded-full py-3 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
            />
            
            {/* Search Results Dropdown */}
            {searchQuery.length > 0 && (
              <div className="absolute top-full left-0 w-full mt-2 bg-surface-container-high/90 backdrop-blur-xl border border-outline-variant/20 rounded-2xl overflow-hidden shadow-lg max-h-60 overflow-y-auto">
                {isSearching ? (
                  <div className="p-4 text-center text-on-surface-variant">搜索中...</div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((result: any, index: number) => (
                    <div 
                      key={index} 
                      className="p-4 border-b border-outline-variant/10 last:border-b-0 hover:bg-white/5 cursor-pointer flex justify-between items-center"
                      onClick={() => handleAddCity(result)}
                    >
                      <div>
                        <div className="font-bold">{result.name}</div>
                        <div className="text-xs text-on-surface-variant">{result.adm2}, {result.adm1}, {result.country}</div>
                      </div>
                      <span className="material-symbols-outlined text-primary">add_circle</span>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-on-surface-variant">未找到相关城市</div>
                )}
              </div>
            )}
          </div>
          
          <section className="w-full space-y-4">
            {/* Current Location */}
            {currentLocation && (
              <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-xl p-5 border border-primary/30 relative overflow-hidden cursor-pointer" onClick={() => setCurrentTab('weather')}>
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                      <h3 className="text-xl font-bold tracking-tight">{currentLocation.name}</h3>
                    </div>
                    <p className="text-sm text-on-surface-variant">当前位置</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-bold">{weatherData?.currentWeather?.temp || '--'}&deg;</span>
                    <span className="text-sm text-on-surface-variant mt-1">{weatherData?.currentWeather?.text || '--'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Saved Cities */}
            {savedCities.map((city, index) => {
              const weather = cityWeather[`${city.lat},${city.lon}`];
              return (
                <div 
                  key={index} 
                  className="bg-surface-container-low/30 backdrop-blur-3xl rounded-xl p-5 border border-outline-variant/10 flex justify-between items-center cursor-pointer hover:bg-surface-container-low/50 transition-colors group"
                  onClick={() => handleSelectCity(city.lat, city.lon, city.name)}
                >
                  <div>
                    <h3 className="text-xl font-bold tracking-tight mb-1">{city.name}</h3>
                    <p className="text-sm text-on-surface-variant">已保存</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <span className="text-3xl font-bold">{weather?.temp || '--'}&deg;</span>
                      <span className="text-sm text-on-surface-variant mt-1">{weather?.text || '--'}</span>
                    </div>
                    <button 
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-error/20 text-error rounded-full"
                      onClick={(e) => handleRemoveCity(e, city.lat, city.lon)}
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        </main>
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-blue-900/20 backdrop-blur-3xl rounded-t-[3rem] pb-safe shadow-[0px_12px_32px_rgba(116,177,255,0.08)]">
          <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('weather')}>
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
          <div className="flex flex-col items-center justify-center bg-primary/20 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('city')}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_city</span>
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
        <div className="flex items-center gap-2">
          <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">城市管理</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="active:scale-95 transition-all" onClick={() => setCurrentTab('settings')}>
            <span className="material-symbols-outlined text-on-surface">settings</span>
          </button>
        </div>
      </header>
      <main className="pt-24 px-6 max-w-lg mx-auto flex flex-col items-center">
        <div className="w-full relative mb-8 z-20">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input 
            type="text" 
            placeholder="搜索城市..." 
            value={searchQuery}
            onChange={handleSearch}
            className="w-full bg-[rgba(255,255,255,0.6)] backdrop-blur-[24px] border border-white/40 rounded-full py-3 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm" 
          />
          
          {/* Search Results Dropdown */}
          {searchQuery.length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white/90 backdrop-blur-xl border border-outline-variant/20 rounded-2xl overflow-hidden shadow-lg max-h-60 overflow-y-auto">
              {isSearching ? (
                <div className="p-4 text-center text-on-surface-variant">搜索中...</div>
              ) : searchResults.length > 0 ? (
                searchResults.map((result: any, index: number) => (
                  <div 
                    key={index} 
                    className="p-4 border-b border-outline-variant/10 last:border-b-0 hover:bg-black/5 cursor-pointer flex justify-between items-center"
                    onClick={() => handleAddCity(result)}
                  >
                    <div>
                      <div className="font-bold">{result.name}</div>
                      <div className="text-xs text-on-surface-variant">{result.adm2}, {result.adm1}, {result.country}</div>
                    </div>
                    <span className="material-symbols-outlined text-primary">add_circle</span>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-on-surface-variant">未找到相关城市</div>
              )}
            </div>
          )}
        </div>
        
        <section className="w-full space-y-4">
          {/* Current Location */}
          {currentLocation && (
            <div className="bg-[rgba(255,255,255,0.6)] backdrop-blur-[24px] border border-primary/30 rounded-xl p-5 relative overflow-hidden shadow-sm cursor-pointer" onClick={() => setCurrentTab('weather')}>
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                    <h3 className="text-xl font-bold tracking-tight">{currentLocation.name}</h3>
                  </div>
                  <p className="text-sm text-on-surface-variant">当前位置</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-3xl font-bold">{weatherData?.currentWeather?.temp || '--'}&deg;</span>
                  <span className="text-sm text-on-surface-variant mt-1">{weatherData?.currentWeather?.text || '--'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Saved Cities */}
          {savedCities.map((city, index) => {
            const weather = cityWeather[`${city.lat},${city.lon}`];
            return (
              <div 
                key={index} 
                className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-xl p-5 flex justify-between items-center shadow-sm cursor-pointer hover:bg-white/60 transition-colors group"
                onClick={() => handleSelectCity(city.lat, city.lon, city.name)}
              >
                <div>
                  <h3 className="text-xl font-bold tracking-tight mb-1">{city.name}</h3>
                  <p className="text-sm text-on-surface-variant">已保存</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-bold">{weather?.temp || '--'}&deg;</span>
                    <span className="text-sm text-on-surface-variant mt-1">{weather?.text || '--'}</span>
                  </div>
                  <button 
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-error/10 text-error rounded-full"
                    onClick={(e) => handleRemoveCity(e, city.lat, city.lon)}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-white/40 backdrop-blur-3xl rounded-t-[2.5rem] shadow-[0_-8px_32px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-on-surface transition-colors cursor-pointer" onClick={() => setCurrentTab('weather')}>
          <span className="material-symbols-outlined">wb_sunny</span>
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
        <div className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('city')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_city</span>
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] font-label mt-1">城市</span>
        </div>
      </nav>
      <div className="fixed top-1/3 left-[-10%] w-[120%] h-[120%] pointer-events-none opacity-30 z-[-1]">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-[120px]"></div>
      </div>
    </div>
  );
}
