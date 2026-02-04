import { useState } from 'react';
import CosmicId from './components/CosmicId';
import TarotVault from './components/TarotVault';
import RuneReading from './components/RuneReading';
import IChingReading from './components/IChingReading';
import MoonPhaseReading from './components/MoonPhaseReading';
import NumerologyDeepDive from './components/NumerologyDeepDive';
import OracleCards from './components/OracleCards';
import AlchemicalElements from './components/AlchemicalElements';
import KnowledgeBase from './components/KnowledgeBase';
import { MusicToggle } from './components/MusicToggle';
import { LoadingScreen } from './components/LoadingScreen';
import { useHoverSound } from './hooks/useHoverSound';
import { DemonicAudio } from './utils/audio';

type TabType = 'cosmic' | 'tarot' | 'runes' | 'iching' | 'moon' | 'numerology' | 'oracle' | 'alchemical' | 'knowledge';

interface NavTab {
  id: TabType;
  label: string;
  icon: string;
}

const PRIMARY_TABS: NavTab[] = [
  { id: 'cosmic', label: 'COSMIC ID', icon: '◆' },
  { id: 'tarot', label: 'TAROT VAULT', icon: '[*]' },
  { id: 'moon', label: 'LUNAR', icon: 'O' },
  { id: 'knowledge', label: 'KNOWLEDGE', icon: '&' },
];

const SECONDARY_TABS: NavTab[] = [
  { id: 'runes', label: 'RUNES', icon: '!!' },
  { id: 'iching', label: 'I CHING', icon: '•' },
  { id: 'numerology', label: 'NUMBERS', icon: '#' },
  { id: 'oracle', label: 'ORACLE', icon: '~' },
  { id: 'alchemical', label: 'ALCHEMY', icon: '%' },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('cosmic');
  const [appLoaded, setAppLoaded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
        <nav className="flex gap-2 md:gap-3 mb-12 px-2 flex-wrap justify-center items-center" role="tablist">
          {/* Primary Tabs */}
          {PRIMARY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setDropdownOpen(false);
                DemonicAudio.playClickSound();
              }}
              onMouseEnter={handleMouseEnter}
              className={`py-2 px-2 md:py-3 md:px-4 border-2 transition-all duration-300 whitespace-nowrap text-xs md:text-sm ${
                activeTab === tab.id
                  ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
                  : 'border-[#FF3333]/30 hover:border-[#FF3333]/60 hover:bg-[#FF3333]/5'
              }`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-label={tab.label}
            >
              <span className="text-[#FF3333]">{tab.icon}</span>
              <span className="font-semibold tracking-wider hidden md:inline md:ml-1">
                {tab.label}
              </span>
              <span className="font-semibold tracking-wider md:hidden text-[10px]">
                {tab.label.split(' ')[0].substring(0, 3)}
              </span>
            </button>
          ))}

          {/* Dropdown Button */}
          <div className="relative">
            <button
              onClick={() => {
                setDropdownOpen(!dropdownOpen);
                DemonicAudio.playClickSound();
              }}
              onMouseEnter={handleMouseEnter}
              className={`py-2 px-2 md:py-3 md:px-4 border-2 transition-all duration-300 whitespace-nowrap text-xs md:text-sm ${
                dropdownOpen
                  ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
                  : 'border-[#FF3333]/30 hover:border-[#FF3333]/60 hover:bg-[#FF3333]/5'
              }`}
              aria-label="More options"
            >
              <span className="text-[#FF3333]">+</span>
              <span className="font-semibold tracking-wider hidden md:inline md:ml-1">MORE</span>
              <span className="font-semibold tracking-wider md:hidden text-[10px]">+</span>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full mt-2 right-0 z-50 border-2 border-[#FF3333]/50 bg-[#050505] shadow-lg min-w-max">
                {SECONDARY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setDropdownOpen(false);
                      DemonicAudio.playClickSound();
                    }}
                    onMouseEnter={handleMouseEnter}
                    className={`w-full text-left px-4 py-3 border-b border-[#FF3333]/20 transition-all text-xs md:text-sm ${
                      activeTab === tab.id
                        ? 'bg-[#FF3333]/20 text-[#FF3333] border-l-2 border-l-[#FF3333]'
                        : 'text-white/70 hover:bg-[#FF3333]/10 hover:text-white'
                    }`}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-label={tab.label}
                  >
                    <span className="text-[#FF3333] mr-2">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main
          className="min-h-[60vh] mb-16 animate-fade-in"
          role="main"
        >
          {activeTab === 'cosmic' && <CosmicId />}
          {activeTab === 'tarot' && <TarotVault />}
          {activeTab === 'runes' && <RuneReading />}
          {activeTab === 'iching' && <IChingReading />}
          {activeTab === 'moon' && <MoonPhaseReading />}
          {activeTab === 'numerology' && <NumerologyDeepDive />}
          {activeTab === 'oracle' && <OracleCards />}
          {activeTab === 'alchemical' && <AlchemicalElements />}
          {activeTab === 'knowledge' && <KnowledgeBase />}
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
