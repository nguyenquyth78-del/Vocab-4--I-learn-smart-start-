import React from 'react';
import { motion } from 'motion/react';
import { Type, PlayCircle, Languages, LayoutGrid } from 'lucide-react';

interface QuizSelectionViewProps {
  onSelectQuiz: (type: string) => void;
}

export default function QuizSelectionView({ onSelectQuiz }: QuizSelectionViewProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 py-4">
        <h2 className="text-2xl font-bold text-[#1E3A8A]">Game Center 🎮</h2>
        <p className="text-gray-500 text-sm">Choose a game to test your skills!</p>
      </div>

      <div className="grid gap-4">
        <GameOption 
          icon={<Type className="text-blue-600" />} 
          title="Spelling Bee" 
          description="Fix missing letters and scrambled words"
          color="bg-blue-50 hover:bg-blue-100"
          onClick={() => onSelectQuiz('spelling')}
        />
        <GameOption 
          icon={<PlayCircle className="text-pink-600" />} 
          title="Listening Star" 
          description="Listen and pick the correct word"
          color="bg-pink-50 hover:bg-pink-100"
          onClick={() => onSelectQuiz('listening')}
        />
        <GameOption 
          icon={<Languages className="text-green-600" />} 
          title="Word Master" 
          description="Match English words with meanings"
          color="bg-green-50 hover:bg-green-100"
          onClick={() => onSelectQuiz('meaning')}
        />
      </div>
    </div>
  );
}

function GameOption({ icon, title, description, color, onClick }: { icon: React.ReactNode, title: string, description: string, color: string, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${color} p-5 rounded-3xl flex items-center gap-5 text-left border border-white shadow-sm transition-all`}
    >
      <div className="bg-white p-3 rounded-2xl shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-gray-800 text-lg">{title}</h4>
        <p className="text-gray-500 text-xs">{description}</p>
      </div>
    </motion.button>
  );
}
