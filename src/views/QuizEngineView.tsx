import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, CheckCircle2, XCircle, ArrowRight, Star, RotateCcw } from 'lucide-react';
import { VocabularyItem } from '../types';
import { speak } from '../services/ttsService';

interface QuizEngineViewProps {
  type: string;
  vocabulary: VocabularyItem[];
  onComplete: (score: number) => void;
}

interface Question {
  id: string;
  word: VocabularyItem;
  type: 'missing' | 'scrambled' | 'listening' | 'en-vn' | 'vn-en';
  question: string;
  answer: string;
  options: string[];
}

export default function QuizEngineView({ type, vocabulary, onComplete }: QuizEngineViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswer, setUserAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    generateQuestions();
  }, [type]);

  const generateQuestions = () => {
    const shuffled = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 5);
    const qs: Question[] = shuffled.map((item, idx) => {
      let qType: any = type;
      if (type === 'spelling') qType = Math.random() > 0.5 ? 'missing' : 'scrambled';
      if (type === 'meaning') qType = Math.random() > 0.5 ? 'en-vn' : 'vn-en';

      let questionText = '';
      let answer = '';
      let options: string[] = [];

      if (qType === 'missing') {
        const chars = item.word.split('');
        const missingIdx = Math.floor(Math.random() * chars.length);
        const originalChar = chars[missingIdx];
        chars[missingIdx] = '_';
        questionText = chars.join('');
        answer = originalChar.toLowerCase();
        // Generate options: 1 correct + 3 random letters
        const distractors = 'abcdefghijklmnopqrstuvwxyz'.replace(answer, '').split('').sort(() => 0.5 - Math.random()).slice(0, 3);
        options = [answer, ...distractors].sort(() => 0.5 - Math.random());
      } else if (qType === 'scrambled') {
        questionText = item.word.split('').sort(() => 0.5 - Math.random()).join('');
        answer = item.word;
        // For scrambled, usually text input, but for kids we might want blocks
        options = []; 
      } else if (qType === 'listening') {
        questionText = 'Listen and choose';
        answer = item.word;
        const otherWords = vocabulary.filter(v => v.id !== item.id).map(v => v.word).sort(() => 0.5 - Math.random()).slice(0, 3);
        options = [answer, ...otherWords].sort(() => 0.5 - Math.random());
      } else if (qType === 'en-vn') {
        questionText = item.word;
        answer = item.meaning;
        const otherMeanings = vocabulary.filter(v => v.id !== item.id).map(v => v.meaning).sort(() => 0.5 - Math.random()).slice(0, 3);
        options = [answer, ...otherMeanings].sort(() => 0.5 - Math.random());
      } else if (qType === 'vn-en') {
        questionText = item.meaning;
        answer = item.word;
        const otherWords = vocabulary.filter(v => v.id !== item.id).map(v => v.word).sort(() => 0.5 - Math.random()).slice(0, 3);
        options = [answer, ...otherWords].sort(() => 0.5 - Math.random());
      }

      return {
        id: `q_${idx}`,
        word: item,
        type: qType,
        question: questionText,
        answer: answer,
        options: options
      };
    });
    setQuestions(qs);
    setCurrentIdx(0);
    setScore(0);
    setShowResult(false);
  };

  const currentQ = questions[currentIdx];

  const handleAnswer = (ans: string) => {
    if (isAnswered) return;
    
    const correct = ans.toLowerCase().trim() === currentQ.answer.toLowerCase().trim();
    setIsCorrect(correct);
    setUserAnswer(ans);
    setIsAnswered(true);
    
    if (correct) {
      setScore(score + 20);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setUserAnswer('');
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (!currentQ && !showResult) return <div className="p-10 text-center font-bold">Loading Game...</div>;

  if (showResult) {
    return (
      <div className="text-center py-8 space-y-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="relative inline-block">
          <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center mx-auto border-4 border-yellow-400">
            <Star size={64} className="text-yellow-500 fill-yellow-500" />
          </div>
          <motion.div 
            initial={{ y: 0 }} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1 }} 
            className="absolute -top-2 -right-2 bg-pink-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 border-white"
          >
            {score}
          </motion.div>
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-[#1E3A8A]">Game Finished!</h2>
          <p className="text-gray-500">You did a great job today!</p>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex justify-around">
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold">Accuracy</p>
            <p className="text-xl font-bold">{(score/100) * 100}%</p>
          </div>
          <div className="w-[1px] bg-gray-100"></div>
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold">Plus Stars</p>
            <p className="text-xl font-bold text-yellow-500">+{score}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={generateQuestions}
            className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />
            Try Again
          </button>
          <button 
            onClick={() => onComplete(score)}
            className="flex-3 bg-[#1E3A8A] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            Go Home
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            className="h-full bg-pink-500"
          />
        </div>
        <span className="text-xs font-bold text-gray-500">{currentIdx + 1}/{questions.length}</span>
      </div>

      {/* Question Card */}
      <motion.div 
        key={currentIdx}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white rounded-3xl p-8 text-center shadow-xl border border-gray-50 relative min-h-[250px] flex flex-col justify-center gap-6"
      >
        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{currentQ.type.replace('-', ' ')}</p>
        
        <div className="space-y-4">
          {currentQ.type === 'listening' ? (
            <button 
              onClick={() => speak(currentQ.answer)}
              className="w-20 h-20 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto shadow-lg hover:scale-105 active:scale-95 transition-transform"
            >
              <Volume2 size={32} />
            </button>
          ) : (
            <h2 className={`font-bold text-[#1E3A8A] ${currentQ.question.length > 10 ? 'text-2xl' : 'text-4xl'}`}>
              {currentQ.question}
            </h2>
          )}
          
          {currentQ.type === 'missing' && <p className="text-gray-400 text-sm">Find the missing letter!</p>}
          {currentQ.type === 'scrambled' && <p className="text-gray-400 text-sm">Put the letters in order!</p>}
        </div>

        {/* Status Overlay */}
        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`absolute top-4 right-4 flex items-center gap-1 font-bold ${isCorrect ? 'text-green-500' : 'text-red-500'}`}
            >
              {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
              <span className="text-sm">{isCorrect ? 'Correct!' : 'Oops!'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Input / Options */}
      <div className="space-y-4">
        {currentQ.type === 'scrambled' ? (
          <div className="space-y-4">
            <input 
              type="text" 
              value={userAnswer}
              onChange={(e) => !isAnswered && setUserAnswer(e.target.value)}
              placeholder="Type the word..."
              className={`w-full bg-white rounded-2xl p-4 text-center text-xl font-bold border-2 transition-all ${
                isAnswered ? (isCorrect ? 'border-green-500' : 'border-red-500') : 'border-gray-100 hover:border-pink-200 focus:border-pink-400'
              }`}
              onKeyDown={(e) => e.key === 'Enter' && handleAnswer(userAnswer)}
            />
            {!isAnswered && (
              <button 
                onClick={() => handleAnswer(userAnswer)}
                className="w-full bg-[#1E3A8A] text-white py-4 rounded-2xl font-bold shadow-lg"
              >
                CHECK
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {currentQ.options.map((option, i) => (
              <button 
                key={i}
                onClick={() => handleAnswer(option)}
                disabled={isAnswered}
                className={`p-4 rounded-2xl text-lg font-bold border-2 transition-all text-left flex items-center justify-between ${
                  isAnswered 
                    ? (option === currentQ.answer 
                        ? 'bg-green-100 border-green-500 text-green-700' 
                        : (option === userAnswer ? 'bg-red-100 border-red-500 text-red-700' : 'bg-gray-50 border-gray-100 text-gray-400'))
                    : 'bg-white border-gray-100 hover:border-blue-200 active:bg-blue-50'
                }`}
              >
                <span>{option}</span>
                {isAnswered && option === currentQ.answer && <CheckCircle2 size={20} />}
                {isAnswered && option === userAnswer && option !== currentQ.answer && <XCircle size={20} />}
              </button>
            ))}
          </div>
        )}

        {isAnswered && (
          <motion.button 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={nextQuestion}
            className="w-full bg-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 mt-4"
          >
            {currentIdx === questions.length - 1 ? 'FINISH' : 'NEXT'}
            <ArrowRight size={20} />
          </motion.button>
        )}
      </div>
    </div>
  );
}
