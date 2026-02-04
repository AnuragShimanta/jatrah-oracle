import { useState } from 'react';
import CosmicId from './components/CosmicId';
import TarotVault from './components/TarotVault';
import { MusicToggle } from './components/MusicToggle';
import { LoadingScreen } from './components/LoadingScreen';
import { useHoverSound } from './hooks/useHoverSound';
import { DemonicAudio } from './utils/audio';

type TabType = 'cosmic' | 'tarot';

interface NavTab {
  id: TabType;
  label: string;
  icon: string;
}

const TABS: NavTab[] = [
  { id: 'cosmic', label: 'THE COSMIC ID', icon: '◆' },
  { id: 'tarot', label: 'THE TAROT VAULT', icon: '♠' },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('cosmic');
  const [appLoaded, setAppLoaded] = useState(false);
  const { handleMouseEnter } = useHoverSound();

  // Show loading screen until audio is initialized
  if (!appLoaded) {
    return <LoadingScreen onComplete={() => setAppLoaded(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono overflow-x-hidden">
      {/* Thunder Flash Overlay */}
      <div className="thunder-overlay" />

      {/* Distant Thunder Flash */}
      <div className="thunder-flash" />

      {/* Upside Down Dust Particles */}
      <div className="upside-down-dust" />
      <div className="upside-down-dust" />
      <div className="upside-down-dust" />
      <div className="upside-down-dust" />
      <div className="upside-down-dust" />

      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#1a0000]/20 to-transparent pointer-events-none" />

      <div className="relative container mx-auto px-4 py-8 max-w-4xl">
        {/* Header Section */}
        <header className="text-center mb-16 space-y-4">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl font-bold tracking-widest glow-text">
              JATRAH ORACLE
            </h1>
            <div className="h-px bg-gradient-to-r from-transparent via-[#FF3333]/50 to-transparent mx-auto max-w-xs" />
          </div>
          <p className="text-[#FF3333] text-xs md:text-sm tracking-[0.2em] uppercase">
            Thine Damnation's Prophecy
          </p>
          <p className="text-[#FF3333]/60 text-[10px] tracking-widest">
            Where Flesh Meets Void • Crimson Threads Unbound
          </p>
        </header>

        {/* Navigation Section */}
        <nav className="flex gap-3 md:gap-4 mb-12 px-2" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                DemonicAudio.playClickSound();
              }}
              onMouseEnter={handleMouseEnter}
              className={`flex-1 py-4 px-4 md:px-6 border-2 transition-all duration-300 relative group ${
                activeTab === tab.id
                  ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
                  : 'border-[#FF3333]/30 hover:border-[#FF3333]/60 hover:bg-[#FF3333]/5'
              }`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-label={tab.label}
            >
              <span className="mr-2 text-[#FF3333] text-sm md:text-base">{tab.icon}</span>
              <span className="text-xs md:text-sm font-semibold tracking-wider">
                {tab.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main
          className="min-h-[60vh] mb-16 animate-fade-in"
          role="main"
        >
          {activeTab === 'cosmic' ? <CosmicId /> : <TarotVault />}
        </main>

        {/* Footer Section */}
        <footer className="mt-20 pt-8 border-t border-[#FF3333]/10">
          <div className="text-center space-y-2">
            <p className="text-[#FF3333]/60 text-xs tracking-widest uppercase">
              Thus Spoke the Abyss
            </p>
            <p className="text-[#FF3333]/40 text-[10px] tracking-[0.3em]">
              ⊗ DAMNATION AWAITS THOSE WHO SEEK ⊗
            </p>
          </div>
        </footer>
      </div>

      {/* Music Control */}
      <MusicToggle />
    </div>
  );
}

export default App;
