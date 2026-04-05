import React from 'react';

interface Props {
  setCurrentTab: (tab: string) => void;
  theme: string;
  setTheme: (theme: string) => void;
}

export default function SettingsTab({ setCurrentTab, theme, setTheme }: Props) {
  if (theme === 'dark') {
    return (
      <div className="bg-background text-on-surface min-h-[max(884px,100dvh)] selection:bg-primary selection:text-on-primary overflow-x-hidden">
        <div className="fixed inset-0 z-[-2] bg-[linear-gradient(180deg,#1e3a8a_0%,#020a2f_100%)]"></div>
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(254,183,0,0.15)_0%,transparent_60%)]"></div>
        <header className="bg-transparent text-blue-200 dark:text-blue-100 flex items-center w-full px-6 pt-4 pb-2 fixed top-0 z-50">
          <button className="hover:opacity-80 transition-opacity active:scale-95 duration-200 mr-4" onClick={() => setCurrentTab('weather')}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">设置</h1>
        </header>
        <main className="pt-24 pb-32 px-6 max-w-lg mx-auto flex flex-col items-center">
          <section className="w-full space-y-6">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">外观</h2>
              <div className="bg-surface-container-low/30 backdrop-blur-3xl rounded-xl border border-outline-variant/10 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 cursor-pointer hover:bg-surface-container-high/20 transition-colors" onClick={() => setTheme('light')}>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">light_mode</span>
                    <span className="font-medium">浅色模式</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 cursor-pointer hover:bg-surface-container-high/20 transition-colors" onClick={() => setTheme('dark')}>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">dark_mode</span>
                    <span className="font-medium">深色模式</span>
                  </div>
                  <span className="material-symbols-outlined text-primary">check</span>
                </div>
                <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-high/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">settings_brightness</span>
                    <span className="font-medium">跟随系统</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">单位</h2>
              <div className="bg-surface-container-low/30 backdrop-blur-3xl rounded-xl border border-outline-variant/10 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 cursor-pointer hover:bg-surface-container-high/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">thermostat</span>
                    <span className="font-medium">温度单位</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="text-sm">摄氏度 (&deg;C)</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-high/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">airwave</span>
                    <span className="font-medium">风速单位</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="text-sm">公里/小时</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">关于</h2>
              <div className="bg-surface-container-low/30 backdrop-blur-3xl rounded-xl border border-outline-variant/10 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 cursor-pointer hover:bg-surface-container-high/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">info</span>
                    <span className="font-medium">版本信息</span>
                  </div>
                  <span className="text-sm text-on-surface-variant">v1.0.0</span>
                </div>
                <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container-high/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">policy</span>
                    <span className="font-medium">隐私政策</span>
                  </div>
                  <span className="material-symbols-outlined text-sm text-on-surface-variant">chevron_right</span>
                </div>
              </div>
            </div>
          </section>
        </main>
        <div className="fixed top-1/3 left-[-10%] w-[120%] h-[120%] pointer-events-none opacity-20 z-[-1]">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent blur-[120px]"></div>
        </div>
      </div>
    );
  }

  // Light Theme
  return (
    <div className="bg-[linear-gradient(180deg,#cde5ff_0%,#f5fafc_100%)] min-h-[max(884px,100dvh)] text-on-surface pb-32 selection:bg-primary selection:text-white overflow-x-hidden font-body">
      <header className="fixed top-0 w-full z-50 flex items-center px-6 pt-4 pb-2 bg-transparent">
        <button className="active:scale-95 transition-all mr-4" onClick={() => setCurrentTab('weather')}>
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </button>
        <h1 className="text-[1.5rem] font-medium tracking-tight font-headline">设置</h1>
      </header>
      <main className="pt-24 px-6 max-w-lg mx-auto flex flex-col items-center">
        <section className="w-full space-y-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">外观</h2>
            <div className="bg-[rgba(255,255,255,0.6)] backdrop-blur-[24px] border border-white/40 rounded-xl overflow-hidden shadow-sm">
              <div className="flex items-center justify-between p-4 border-b border-white/40 cursor-pointer hover:bg-white/40 transition-colors" onClick={() => setTheme('light')}>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">light_mode</span>
                  <span className="font-medium">浅色模式</span>
                </div>
                <span className="material-symbols-outlined text-primary">check</span>
              </div>
              <div className="flex items-center justify-between p-4 border-b border-white/40 cursor-pointer hover:bg-white/40 transition-colors" onClick={() => setTheme('dark')}>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">dark_mode</span>
                  <span className="font-medium">深色模式</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">settings_brightness</span>
                  <span className="font-medium">跟随系统</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">单位</h2>
            <div className="bg-[rgba(255,255,255,0.6)] backdrop-blur-[24px] border border-white/40 rounded-xl overflow-hidden shadow-sm">
              <div className="flex items-center justify-between p-4 border-b border-white/40 cursor-pointer hover:bg-white/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">thermostat</span>
                  <span className="font-medium">温度单位</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="text-sm">摄氏度 (&deg;C)</span>
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">airwave</span>
                  <span className="font-medium">风速单位</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="text-sm">公里/小时</span>
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary mb-4 px-2">关于</h2>
            <div className="bg-[rgba(255,255,255,0.6)] backdrop-blur-[24px] border border-white/40 rounded-xl overflow-hidden shadow-sm">
              <div className="flex items-center justify-between p-4 border-b border-white/40 cursor-pointer hover:bg-white/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">info</span>
                  <span className="font-medium">版本信息</span>
                </div>
                <span className="text-sm text-on-surface-variant">v1.0.0</span>
              </div>
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">policy</span>
                  <span className="font-medium">隐私政策</span>
                </div>
                <span className="material-symbols-outlined text-sm text-on-surface-variant">chevron_right</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="fixed top-1/3 left-[-10%] w-[120%] h-[120%] pointer-events-none opacity-30 z-[-1]">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-[120px]"></div>
      </div>
    </div>
  );
}
