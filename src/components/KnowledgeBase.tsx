import { useState } from 'react';
import { GLOSSARY, searchGlossary, getGlossaryByCategory } from '../utils/glossary';
import { useHoverSound } from '../hooks/useHoverSound';
import { useUser } from '../context/UserContext';

type CategoryFilter = 'all' | 'tarot' | 'numerology' | 'astrology' | 'runes' | 'general';

export default function KnowledgeBase() {
  const { handleMouseEnter } = useHoverSound();
  useUser(); // Initialize context
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedEntry, setSelectedEntry] = useState<any>(null);

  const getFilteredEntries = () => {
    let entries = GLOSSARY;
    
    if (category !== 'all') {
      entries = getGlossaryByCategory(category);
    }
    
    if (searchTerm) {
      entries = searchGlossary(searchTerm);
    }
    
    return entries;
  };

  const filteredEntries = getFilteredEntries();
  const categories: { id: CategoryFilter; label: string; symbol: string }[] = [
    { id: 'all', label: 'All', symbol: '[*]' },
    { id: 'tarot', label: 'Tarot', symbol: '[T]' },
    { id: 'numerology', label: 'Numerology', symbol: '[N]' },
    { id: 'astrology', label: 'Astrology', symbol: '[A]' },
    { id: 'runes', label: 'Runes', symbol: '[R]' },
    { id: 'general', label: 'General', symbol: '[G]' }
  ];

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF3333]">KNOWLEDGE BASE</h2>
        <p className="text-[#FF3333]/60 text-sm tracking-widest">Glossary of Mystical Wisdom</p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search mystical terms..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setSelectedEntry(null);
          }}
          onMouseEnter={handleMouseEnter}
          className="w-full bg-[#0a0a0a] border-2 border-[#FF3333]/30 text-white px-4 py-3 focus:border-[#FF3333] outline-none transition-colors placeholder:text-white/30"
        />
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setCategory(cat.id);
              setSearchTerm('');
              setSelectedEntry(null);
            }}
            onMouseEnter={handleMouseEnter}
            className={`px-3 py-2 border-2 transition-all text-sm font-bold ${
              category === cat.id
                ? 'border-[#FF3333] bg-[#FF3333]/10 text-[#FF3333]'
                : 'border-[#FF3333]/30 text-white/60 hover:border-[#FF3333]/60'
            }`}
          >
            {cat.symbol} {cat.label}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="text-center text-[#FF3333]/60 text-xs tracking-widest">
        {filteredEntries.length} ENTRIES FOUND
      </div>

      {/* Entries Grid or Detail View */}
      {selectedEntry ? (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          {/* Detail View */}
          <button
            onClick={() => setSelectedEntry(null)}
            onMouseEnter={handleMouseEnter}
            className="text-[#FF3333] text-sm hover:text-white transition-colors"
          >
            ← BACK TO LIST
          </button>

          <div className="border-2 border-[#FF3333] p-6 bg-[#FF3333]/5 space-y-4">
            <h3 className="text-3xl text-[#FF3333] font-bold">{selectedEntry.term}</h3>
            <p className="text-[#FF3333]/60 text-xs uppercase tracking-widest">{selectedEntry.category}</p>
            
            <div className="border-t border-[#FF3333]/30 pt-4">
              <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider mb-2">Definition</h4>
              <p className="text-white/80 text-sm leading-relaxed">{selectedEntry.definition}</p>
            </div>

            {selectedEntry.example && (
              <div className="border-t border-[#FF3333]/30 pt-4">
                <h4 className="text-[#FF3333] font-bold uppercase text-sm tracking-wider mb-2">Example</h4>
                <p className="text-white/60 text-sm italic">{selectedEntry.example}</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-in">
          {filteredEntries.map((entry, index) => (
            <button
              key={index}
              onClick={() => setSelectedEntry(entry)}
              onMouseEnter={handleMouseEnter}
              className="border-2 border-[#FF3333]/30 p-4 text-left hover:border-[#FF3333] hover:bg-[#FF3333]/5 transition-all text-sm space-y-2 group"
            >
              <h4 className="text-[#FF3333] font-bold group-hover:text-white transition-colors">
                {entry.term}
              </h4>
              <p className="text-white/60 text-xs">{entry.definition.substring(0, 50)}...</p>
              <p className="text-[#FF3333]/60 text-[10px] uppercase tracking-wider">{entry.category}</p>
            </button>
          ))}
        </div>
      )}

      {filteredEntries.length === 0 && (
        <div className="text-center py-8 border-2 border-[#FF3333]/30 p-6">
          <p className="text-[#FF3333]/60 text-sm">No entries match your search.</p>
        </div>
      )}
    </div>
  );
}
