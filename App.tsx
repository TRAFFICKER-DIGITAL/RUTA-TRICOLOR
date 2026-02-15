
import React, { useState, useEffect } from 'react';
import { Tab } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import ExploreScreen from './components/ExploreScreen';
import CommunityScreen from './components/CommunityScreen';
import ChatScreen from './components/ChatScreen';
import ProfileScreen from './components/ProfileScreen';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.WELCOME);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderContent = () => {
    switch (currentTab) {
      case Tab.WELCOME:
        return <WelcomeScreen onStart={() => setCurrentTab(Tab.EXPLORE)} />;
      case Tab.EXPLORE:
        return <ExploreScreen />;
      case Tab.COMMUNITY:
        return <CommunityScreen />;
      case Tab.CHAT:
        return <ChatScreen />;
      case Tab.PROFILE:
        return <ProfileScreen isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} />;
      default:
        return <ExploreScreen />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Top Status Bar (iOS style) */}
      {currentTab !== Tab.WELCOME && (
        <div className="h-10 w-full px-6 flex justify-between items-center fixed top-0 z-[100] bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md">
          <span className="text-sm font-bold">9:41</span>
          <div className="flex items-center space-x-1.5">
            <span className="material-symbols-outlined text-[18px]">signal_cellular_alt</span>
            <span className="material-symbols-outlined text-[18px]">wifi</span>
            <span className="material-symbols-outlined text-[18px]">battery_full</span>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-grow ${currentTab !== Tab.WELCOME ? 'pt-10 pb-24' : ''}`}>
        {renderContent()}
      </main>

      {/* Floating AI Button (Visible only on some screens) */}
      {currentTab === Tab.EXPLORE && (
        <button 
          onClick={() => setCurrentTab(Tab.CHAT)}
          className="fixed bottom-28 right-6 z-50 bg-gradient-to-br from-vzla_blue to-vzla_red text-white p-4 rounded-3xl shadow-2xl active:scale-90 transition-transform flex items-center space-x-3 pr-8 border border-white/20"
        >
          <div className="bg-white/10 backdrop-blur-md p-2 rounded-2xl">
            <span className="material-symbols-outlined fill-1 text-vzla_yellow">smart_toy</span>
          </div>
          <div className="text-left">
            <p className="text-[8px] uppercase font-black tracking-widest leading-none opacity-80">Asistente</p>
            <p className="font-black text-sm tracking-tight">RUTA IA</p>
          </div>
        </button>
      )}

      {/* Bottom Nav */}
      {currentTab !== Tab.WELCOME && (
        <Navigation currentTab={currentTab} setTab={setCurrentTab} />
      )}
    </div>
  );
};

export default App;
