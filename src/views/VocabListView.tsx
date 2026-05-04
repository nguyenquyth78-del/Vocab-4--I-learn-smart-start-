import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Volume2, X, ChevronRight } from 'lucide-react';
import { VocabularyItem } from '../types';
import { speak } from '../services/ttsService';

interface VocabListViewProps {
  vocabulary: VocabularyItem[];
  onWordSelect: (word: VocabularyItem) => void;
}

export default function VocabListView({ vocabulary, onWordSelect }: VocabListViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [activeWord, setActiveWord] = useState<VocabularyItem | null>(null);

  const units = Array.from(new Set(vocabulary.map(v => v.unit))).sort();

  const filteredVocab = vocabulary.filter(v => {
    const matchesSearch = v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         v.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUnit = selectedUnit ? v.unit === selectedUnit : true;
    return matchesSearch && matchesUnit;
  });

  return (
    <div className="space-y-4">
      {/* Search & Filter */}
      <div className="sticky top-[60px] z-20 bg-[#F8FAFC]/80 backdrop-blur-md py-2 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search word or meaning..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-10 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F472B6]/50 transition-all"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 bg-gray-100 rounded-full"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button 
            onClick={() => setSelectedUnit(null)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedUnit === null 
                ? 'bg-[#1E3A8A] text-white' 
                : 'bg-white text-gray-500 border border-gray-100'
            }`}
          >
            All Units
          </button>
          {units.map(unit => (
            <button 
              key={unit}
              onClick={() => setSelectedUnit(unit)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedUnit === unit 
                  ? 'bg-[#1E3A8A] text-white' 
                  : 'bg-white text-gray-500 border border-gray-100'
              }`}
            >
              {unit}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3 pb-8">
        {filteredVocab.length > 0 ? (
          filteredVocab.map((item) => (
            <motion.div 
              layout
              key={item.id}
              onClick={() => setActiveWord(activeWord?.id === item.id ? null : item)}
              className={`bg-white rounded-2xl shadow-sm border border-gray-50 transition-all overflow-hidden ${
                activeWord?.id === item.id ? 'ring-2 ring-pink-400' : ''
              }`}
            >
              <div className="p-4 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                    {item.word.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A]">{item.word}</h4>
                    <p className="text-gray-400 text-xs italic">{item.ipa}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      speak(item.word);
                    }}
                    className="p-2 bg-pink-50 text-pink-500 rounded-full hover:bg-pink-100 transition-colors"
                  >
                    <Volume2 size={18} />
                  </button>
                  <ChevronRight size={18} className={`text-gray-300 transition-transform ${activeWord?.id === item.id ? 'rotate-90' : ''}`} />
                </div>
              </div>

              <AnimatePresence>
                {activeWord?.id === item.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4 bg-gray-50"
                  >
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex justify-between items-start mt-2">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-gray-500">Meaning</p>
                          <p className="text-sm font-bold text-gray-800">{item.meaning}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] uppercase font-bold text-gray-500">Topic</p>
                          <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">
                            {item.topic}
                          </span>
                        </div>
                      </div>
                      {item.example && (
                        <div className="mt-3 bg-white p-3 rounded-xl border border-gray-100">
                          <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Example</p>
                          <p className="text-xs text-gray-600 italic">"{item.example}"</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium">No words found. Try another search!</p>
          </div>
        )}
      </div>
    </div>
  );
}
