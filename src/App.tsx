import { useState } from 'react';
import CosmicId from './components/CosmicId';
import TarotVault from './components/TarotVault';

function App() {
  const [activeTab, setActiveTab] = useState<'cosmic' | 'tarot'>('cosmic');

  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-2 tracking-wider glow-text">
            JATRAH ORACLE
          </h1>
          <p className="text-[#FF3333] text-sm md:text-base tracking-widest">
            DIVINE INTELLIGENCE SYSTEM
          </p>
        </header>

        <nav className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('cosmic')}
            className={`flex-1 py-4 px-6 border-2 transition-all duration-300 ${
              activeTab === 'cosmic'
                ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
                : 'border-[#FF3333]/30 hover:border-[#FF3333]/60'
            }`}
          >
            THE COSMIC ID
          </button>
          <button
            onClick={() => setActiveTab('tarot')}
            className={`flex-1 py-4 px-6 border-2 transition-all duration-300 ${
              activeTab === 'tarot'
                ? 'border-[#FF3333] bg-[#FF3333]/10 glow-border'
                : 'border-[#FF3333]/30 hover:border-[#FF3333]/60'
            }`}
          >
            THE TAROT VAULT
          </button>
        </nav>

        <main className="min-h-[60vh]">
          {activeTab === 'cosmic' ? <CosmicId /> : <TarotVault />}
        </main>

        <footer className="mt-16 text-center text-[#FF3333]/50 text-xs tracking-wider">
          REALITY IS A CONSTRUCT // THE ORACLE SEES ALL
        </footer>
      </div>
    </div>
  );
}

export default App;
