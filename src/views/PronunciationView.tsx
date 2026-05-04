import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, BookOpen, Star, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { speak } from '../services/ttsService';

export default function PronunciationView() {
  const [activeTab, setActiveTab] = useState<'theory' | 'practice'>('theory');
  const [selectedTopic, setSelectedTopic] = useState<'s/es' | 'ed' | 'stress'>('s/es');

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
        <button 
          onClick={() => setActiveTab('theory')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'theory' ? 'bg-[#1E3A8A] text-white' : 'text-gray-500'
          }`}
        >
          <BookOpen size={18} />
          Theory
        </button>
        <button 
          onClick={() => setActiveTab('practice')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'practice' ? 'bg-[#1D4ED8] text-white' : 'text-gray-500'
          }`}
        >
          <Star size={18} />
          Practice
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {(['s/es', 'ed', 'stress'] as const).map(topic => (
          <button 
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-6 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all capitalize border ${
              selectedTopic === topic ? 'bg-pink-500 text-white border-pink-500' : 'bg-white text-gray-500 border-gray-100'
            }`}
          >
            {topic} Sounds
          </button>
        ))}
      </div>

      {activeTab === 'theory' ? (
        <PronunciationTheory topic={selectedTopic} />
      ) : (
        <PronunciationPractice topic={selectedTopic} />
      )}
    </div>
  );
}

function PronunciationTheory({ topic }: { topic: string }) {
  return (
    <motion.div 
      key={topic}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 space-y-4">
        <div className="flex items-center gap-2 text-[#1E3A8A]">
          <Info size={20} />
          <h3 className="font-bold text-lg">Rules for {topic}</h3>
        </div>

        {topic === 's/es' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <RuleCard sound="/s/" description="After voiceless sounds: /p/, /t/, /k/, /f/, /θ/" examples={['cats', 'books', 'lips']} />
            <RuleCard sound="/z/" description="After voiced sounds: /b/, /d/, /ɡ/, /v/, /m/, /n/, vowels..." examples={['dogs', 'bees', 'rooms']} />
            <RuleCard sound="/ɪz/" description="After sibilants: /s/, /z/, /ʃ/, /tʃ/, /ʒ/, /dʒ/" examples={['buses', 'watches', 'boxes']} />
          </div>
        )}

        {topic === 'ed' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <RuleCard sound="/t/" description="After voiceless sounds: /p/, /k/, /f/, /s/, /ʃ/, /tʃ/" examples={['looked', 'washed', 'helped']} />
            <RuleCard sound="/d/" description="After voiced sounds: /b/, /ɡ/, /v/, /z/, /m/, /n/, vowels..." examples={['played', 'called', 'loved']} />
            <RuleCard sound="/ɪd/" description="After /t/ or /d/" examples={['wanted', 'needed', 'started']} />
          </div>
        )}

        {topic === 'stress' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <p>Word stress is the "strong" syllable in a word.</p>
            <div className="bg-blue-50 p-4 rounded-2xl border-l-4 border-blue-400">
              <p className="font-bold text-blue-700 mb-1">Rule 1</p>
              <p>Most 2-syllable **nouns** have stress on the first syllable.</p>
              <p className="text-xs text-blue-600 mt-2 font-medium italic">Examples: **TA**ble, **PEN**cil, **AN**imal</p>
            </div>
            <div className="bg-pink-50 p-4 rounded-2xl border-l-4 border-pink-400">
              <p className="font-bold text-pink-700 mb-1">Rule 2</p>
              <p>Most 2-syllable **verbs** have stress on the second syllable.</p>
              <p className="text-xs text-pink-600 mt-2 font-medium italic">Examples: be**GIN**, re**LAX**, de**CIDE**</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function RuleCard({ sound, description, examples }: { sound: string, description: string, examples: string[] }) {
  return (
    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-[#1E3A8A] text-white px-2 py-0.5 rounded-lg font-mono text-sm">{sound}</span>
        <p className="font-bold text-gray-700">{description}</p>
      </div>
      <div className="flex gap-2">
        {examples.map(ex => (
          <button 
            key={ex}
            onClick={() => speak(ex)}
            className="flex items-center gap-1 bg-white border border-gray-200 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-50 transition-colors"
          >
            {ex} <Volume2 size={12} />
          </button>
        ))}
      </div>
    </div>
  );
}

function PronunciationPractice({ topic }: { topic: string }) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const handlePractice = (word: string, sound: string) => {
    speak(word);
    setFeedback(`Great! "${word}" ends with the ${sound} sound.`);
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h4 className="font-bold text-[#1E3A8A] mb-4">Select the correct sound!</h4>
        
        <div className="space-y-6">
          <div className="text-center p-6 bg-pink-50 rounded-3xl border-2 border-dashed border-pink-200">
            <h2 className="text-4xl font-bold text-pink-600 mb-4">buses</h2>
            <div className="grid grid-cols-3 gap-3">
              {['/s/', '/z/', '/ɪz/'].map(s => (
                <button 
                  key={s}
                  onClick={() => handlePractice('buses', s)}
                  className="bg-white py-3 rounded-2xl font-bold text-pink-600 border border-pink-100 shadow-sm active:scale-95 transition-transform"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-3xl border-2 border-dashed border-blue-200">
            <h2 className="text-4xl font-bold text-blue-600 mb-4">watched</h2>
            <div className="grid grid-cols-3 gap-3">
              {['/t/', '/d/', '/ɪd/'].map(s => (
                <button 
                  key={s}
                  onClick={() => handlePractice('watched', s)}
                  className="bg-white py-3 rounded-2xl font-bold text-blue-600 border border-blue-100 shadow-sm active:scale-95 transition-transform"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-green-500 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg"
          >
            <CheckCircle2 />
            <p className="font-bold text-sm">{feedback}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
