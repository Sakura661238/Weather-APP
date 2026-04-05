import React from 'react';

interface Props {
  setCurrentTab: (tab: string) => void;
  theme: string;
  weatherData?: any;
}

export default function IndexTab({ setCurrentTab, theme, weatherData }: Props) {
  const locationName = weatherData?.location?.name || '定位中...';
  const indices = weatherData?.indices || [];

  const getIndexData = (type: string) => {
    return indices.find((item: any) => item.type === type) || { category: '--', text: '--' };
  };

  const uvIndex = getIndexData('5'); // 紫外线指数
  const dressIndex = getIndexData('3'); // 穿衣指数
  const carWashIndex = getIndexData('2'); // 洗车指数
  const sportIndex = getIndexData('1'); // 运动指数
  const coldIndex = getIndexData('9'); // 感冒指数
  const allergyIndex = getIndexData('14'); // 过敏指数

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
          <section className="w-full mb-8">
            <h2 className="text-[2rem] font-bold tracking-tight mb-2">生活指数</h2>
            <p className="text-on-surface-variant">今日生活建议</p>
          </section>
          <section className="w-full grid grid-cols-2 gap-4">
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-secondary">wb_sunny</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">紫外线指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{uvIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{uvIndex.text}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-primary">checkroom</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">穿衣指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{dressIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{dressIndex.text}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-tertiary">directions_car</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">洗车指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{carWashIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{carWashIndex.text}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-primary-dim">sports_basketball</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">运动指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{sportIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{sportIndex.text}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-secondary-dim">local_pharmacy</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">感冒指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{coldIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{coldIndex.text}</span>
              </div>
            </div>
            <div className="bg-surface-container-high/40 backdrop-blur-3xl rounded-lg p-5 flex flex-col justify-between border border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[1.2rem] text-tertiary-dim">park</span>
                <span className="text-[0.6875rem] uppercase tracking-[0.05em] font-bold text-on-surface-variant">过敏指数</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold">{allergyIndex.category}</span>
                <span className="text-[0.6875rem] font-medium text-on-surface-variant mt-1 line-clamp-2">{allergyIndex.text}</span>
              </div>
            </div>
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
          <div className="flex flex-col items-center justify-center bg-primary/20 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('index')}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>grid_view</span>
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
        <section className="w-full mb-8">
          <h2 className="text-[2rem] font-bold tracking-tight mb-2">生活指数</h2>
          <p className="text-on-surface-variant">今日生活建议</p>
        </section>
        <section className="w-full grid grid-cols-2 gap-4">
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-secondary">wb_sunny</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">紫外线指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{uvIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{uvIndex.text}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-primary">checkroom</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">穿衣指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{dressIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{dressIndex.text}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-tertiary">directions_car</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">洗车指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{carWashIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{carWashIndex.text}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-primary">sports_basketball</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">运动指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{sportIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{sportIndex.text}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-secondary-dim">local_pharmacy</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">感冒指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{coldIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{coldIndex.text}</div>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-[24px] border border-white/20 rounded-lg p-5 flex flex-col justify-between h-36">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.2rem] text-tertiary-dim">park</span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">过敏指数</span>
            </div>
            <div>
              <div className="text-2xl font-semibold">{allergyIndex.category}</div>
              <div className="text-[0.6875rem] text-on-surface-variant font-medium mt-1 line-clamp-2">{allergyIndex.text}</div>
            </div>
          </div>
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
        <div className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-full px-5 py-2 active:scale-95 transition-all cursor-pointer" onClick={() => setCurrentTab('index')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>grid_view</span>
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

