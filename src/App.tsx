/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BookOpen, 
  Gamepad2, 
  Mic2, 
  MessageCircle,
  Search,
  ChevronLeft,
  Volume2,
  Filter,
  CheckCircle2,
  Star
} from 'lucide-react';
import vocabularyData from './data/vocabulary.json';
import { VocabularyItem, Progress } from './types';
import { speak } from './services/ttsService';

// View Components (to be implemented in detail below or imported)
import HomeView from './views/HomeView';
import VocabListView from './views/VocabListView';
import QuizSelectionView from './views/QuizSelectionView';
import QuizEngineView from './views/QuizEngineView';
import PronunciationView from './views/PronunciationView';
import AIChatView from './views/AIChatView';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'vocab' | 'quiz-select' | 'quiz-play' | 'pronunciation' | 'ai'>('home');
  const [selectedWord, setSelectedWord] = useState<VocabularyItem | null>(null);
  const [selectedQuizType, setSelectedQuizType] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [progress, setProgress] = useState<Progress>({
    score: 0,
    completedUnits: [],
    totalAnswers: 0,
    correctAnswers: 0
  });

  // Load progress from local storage
  useEffect(() => {
    const saved = localStorage.getItem('vocab4_progress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const saveProgress = (newProgress: Progress) => {
    setProgress(newProgress);
    localStorage.setItem('vocab4_progress', JSON.stringify(newProgress));
  };

  const navigateToView = (view: any) => {
    setCurrentView(view);
    setSelectedWord(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E3A8A] font-sans selection:bg-[#F472B6]/30">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          {currentView !== 'home' && (
            <button 
              onClick={() => navigateToView('home')}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <h1 className="font-bold text-lg text-[#1E3A8A]">
            {currentView === 'home' ? 'Vocab 4' : 
             currentView === 'vocab' ? 'Vocabulary' : 
             currentView === 'quiz-select' ? 'Play Quiz' : 
             currentView === 'pronunciation' ? 'Pronunciation' : 
             currentView === 'ai' ? 'AI Teacher' : 'Quiz'}
          </h1>
        </div>
        <div className="flex items-center gap-1 bg-[#1E3A8A] text-white px-3 py-1 rounded-full text-sm font-bold">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span>{progress.score}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 pt-4 px-4 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'home' && (
              <HomeView 
                progress={progress} 
                onNavigate={navigateToView} 
              />
            )}
            {currentView === 'vocab' && (
              <VocabListView 
                vocabulary={vocabularyData as VocabularyItem[]} 
                onWordSelect={(word) => { setSelectedWord(word); }}
              />
            )}
            {currentView === 'quiz-select' && (
              <QuizSelectionView 
                onSelectQuiz={(type) => { 
                  setSelectedQuizType(type); 
                  setCurrentView('quiz-play'); 
                }} 
              />
            )}
            {currentView === 'quiz-play' && selectedQuizType && (
              <QuizEngineView 
                type={selectedQuizType} 
                vocabulary={vocabularyData as VocabularyItem[]}
                onComplete={(score) => {
                  saveProgress({
                    ...progress,
                    score: progress.score + score,
                    totalAnswers: progress.totalAnswers + 10, // Assuming 10 q per quiz
                    correctAnswers: progress.correctAnswers + Math.floor(score / 10)
                  });
                  setCurrentView('home');
                }}
              />
            )}
            {currentView === 'pronunciation' && (
              <PronunciationView />
            )}
            {currentView === 'ai' && (
              <AIChatView />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <NavButton 
          active={currentView === 'home'} 
          icon={<Home size={22} />} 
          label="Home" 
          onClick={() => navigateToView('home')} 
        />
        <NavButton 
          active={currentView === 'vocab'} 
          icon={<BookOpen size={22} />} 
          label="Words" 
          onClick={() => navigateToView('vocab')} 
        />
        <NavButton 
          active={currentView === 'quiz-select' || currentView === 'quiz-play'} 
          icon={<Gamepad2 size={22} />} 
          label="Play" 
          onClick={() => navigateToView('quiz-select')} 
        />
        <NavButton 
          active={currentView === 'pronunciation'} 
          icon={<Mic2 size={22} />} 
          label="Phonics" 
          onClick={() => navigateToView('pronunciation')} 
        />
        <NavButton 
          active={currentView === 'ai'} 
          icon={<MessageCircle size={22} />} 
          label="Teacher" 
          onClick={() => navigateToView('ai')} 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${
        active ? 'text-[#F472B6] scale-110' : 'text-gray-400'
      }`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}

