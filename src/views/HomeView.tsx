import React from 'react';
import { motion } from 'motion/react';
import { Book, Gamepad2, Mic2, Star, Award, TrendingUp } from 'lucide-react';
import { Progress } from '../types';

interface HomeViewProps {
  progress: Progress;
  onNavigate: (view: string) => void;
}

export default function HomeView({ progress, onNavigate }: HomeViewProps) {
  const accuracy = progress.totalAnswers > 0 
    ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <motion.div 
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] p-6 rounded-3xl text-white shadow-xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-1">Hi, Student! 👋</h2>
          <p className="text-blue-100 text-sm">Ready to learn English today?</p>
          
          <div className="mt-6 flex gap-4">
            <div className="bg-white/20 px-3 py-2 rounded-2xl backdrop-blur-md">
              <p className="text-[10px] uppercase font-bold opacity-70">Accuracy</p>
              <p className="text-xl font-bold">{accuracy}%</p>
            </div>
            <div className="bg-white/20 px-3 py-2 rounded-2xl backdrop-blur-md">
              <p className="text-[10px] uppercase font-bold opacity-70">Score</p>
              <p className="text-xl font-bold">{progress.score}</p>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <Award className="absolute bottom-4 right-4 text-white/20 w-24 h-24 rotate-12" />
      </motion.div>

      {/* Main Menu Grid */}
      <div className="grid grid-cols-2 gap-4">
        <MenuCard 
          color="bg-[#F472B6]" 
          icon={<Book className="text-white" />} 
          title="Vocabulary" 
          subtitle="Unit 1 - 4"
          onClick={() => onNavigate('vocab')}
        />
        <MenuCard 
          color="bg-[#8B5CF6]" 
          icon={<Gamepad2 className="text-white" />} 
          title="Play Quiz" 
          subtitle="Word games"
          onClick={() => onNavigate('quiz-select')}
        />
        <MenuCard 
          color="bg-[#10B981]" 
          icon={<Mic2 className="text-white" />} 
          title="Pronunciation" 
          subtitle="Sounds & Stress"
          onClick={() => onNavigate('pronunciation')}
        />
        <MenuCard 
          color="bg-[#F59E0B]" 
          icon={<TrendingUp className="text-white" />} 
          title="Progress" 
          subtitle="Check your stats"
          onClick={() => {}} 
        />
      </div>

      {/* Unit Progress List */}
      <div className="space-y-3">
        <h3 className="font-bold text-lg px-1">Current Units</h3>
        {['Unit 1: Animals', 'Unit 2: House', 'Unit 3: School', 'Unit 4: Food'].map((u, i) => (
          <div 
            key={i}
            className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                i === 0 ? 'bg-orange-400' : i === 1 ? 'bg-blue-400' : i === 2 ? 'bg-green-400' : 'bg-pink-400'
              }`}>
                {i + 1}
              </div>
              <div>
                <p className="font-bold text-sm">{u}</p>
                <div className="w-32 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-blue-500 w-[60%]"></div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => onNavigate('vocab')}
              className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
            >
              Learn
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuCard({ color, icon, title, subtitle, onClick }: { color: string, icon: React.ReactNode, title: string, subtitle: string, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${color} p-4 rounded-3xl text-left shadow-lg overflow-hidden relative group`}
    >
      <div className="bg-white/20 p-2 rounded-xl w-fit mb-3">
        {icon}
      </div>
      <h4 className="font-bold text-white text-md tracking-tight leading-tight">{title}</h4>
      <p className="text-white/70 text-[10px] uppercase font-bold mt-1">{subtitle}</p>
      
      <div className="absolute top-[-10px] right-[-10px] w-12 h-12 bg-white/10 rounded-full group-hover:scale-150 transition-around duration-500"></div>
    </motion.button>
  );
}
