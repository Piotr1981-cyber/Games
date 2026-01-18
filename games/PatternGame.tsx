
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const PATTERN_ELEMENTS = ['🎈', '🍭', '🍦', '🍩', '🍪', '🍰', '🍎', '🍓', '🐱', '🐶', '🚗', '🚀', '🌈', '☀️', '🌙', '⭐'];

type GameState = 'playing' | 'finished';

const PatternGame: React.FC<GameProps> = ({ lang, onComplete, onExit }) => {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentRound, setCurrentRound] = useState(1);
  const [pattern, setPattern] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const t = UI_STRINGS[lang];
  const roundsPerLevel = 3;
  const totalLevels = 3;

  useEffect(() => {
    if (gameState === 'playing') {
      generatePattern();
    }
  }, [currentLevel, currentRound, gameState]);

  const generatePattern = () => {
    const items = [...PATTERN_ELEMENTS].sort(() => Math.random() - 0.5);
    const a = items[0];
    const b = items[1];
    const c = items[2];

    let p: string[] = [];
    let correct = '';

    if (currentLevel === 1) {
      p = [a, b, a, b];
      correct = a;
    } else if (currentLevel === 2) {
      p = [a, a, b, a, a];
      correct = b;
    } else {
      p = [a, b, c, a, b];
      correct = c;
    }

    setPattern(p);
    setCorrectAnswer(correct);
    
    const opts = [correct];
    while (opts.length < 4) {
      const rand = PATTERN_ELEMENTS[Math.floor(Math.random() * PATTERN_ELEMENTS.length)];
      if (!opts.includes(rand)) opts.push(rand);
    }
    setOptions(opts.sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  };

  const handleChoice = (emoji: string) => {
    if (isCorrect !== null) return;

    if (emoji === correctAnswer) {
      setIsCorrect(true);
      
      setTimeout(() => {
        if (currentRound < roundsPerLevel) {
          setCurrentRound(r => r + 1);
        } else if (currentLevel < totalLevels) {
          setCurrentLevel(l => l + 1);
          setCurrentRound(1);
        } else {
          setGameState('finished');
          onComplete(); 
        }
      }, 1200);
    } else {
      setIsCorrect(false);
      setTimeout(() => setIsCorrect(null), 800);
    }
  };

  const resetGame = () => {
    setCurrentLevel(1);
    setCurrentRound(1);
    setGameState('playing');
  };

  if (gameState === 'finished') {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center w-full">
        <div className="text-9xl mb-8 animate-bounce">🏆</div>
        <h2 className="text-5xl font-kids text-orange-500 mb-4">{lang === 'pl' ? 'MISTRZ LOGIKI!' : 'LOGIC MASTER!'}</h2>
        <p className="text-2xl text-slate-600 mb-12 font-medium">
          {lang === 'pl' ? 'Udało Ci się przejść wszystkie poziomy!' : 'You completed all the levels!'} 🌟
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <button
            onClick={resetGame}
            className="bg-orange-500 text-white text-2xl font-kids px-10 py-5 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            {t.playAgain}
          </button>
          <button
            onClick={onExit}
            className="bg-slate-200 text-slate-700 text-2xl font-kids px-10 py-5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            {t.backToMenu}
          </button>
        </div>
      </div>
    );
  }

  const levelName = lang === 'pl' 
    ? (currentLevel === 1 ? 'ŁATWY' : currentLevel === 2 ? 'ŚREDNI' : 'TRUDNY')
    : (currentLevel === 1 ? 'EASY' : currentLevel === 2 ? 'MEDIUM' : 'HARD');
  const levelColor = currentLevel === 1 ? 'text-green-500' : currentLevel === 2 ? 'text-blue-500' : 'text-purple-500';

  return (
    <div className="flex flex-col items-center py-4 w-full">
      <div className="flex justify-between w-full max-w-2xl mb-8 px-4">
        <div className="flex flex-col">
            <span className={`font-kids text-xl ${levelColor}`}>{t.level} {currentLevel}: {levelName}</span>
            <span className="text-slate-400 font-bold text-sm uppercase">
              {lang === 'pl' ? `Zadanie ${currentRound} z ${roundsPerLevel}` : `Task ${currentRound} of ${roundsPerLevel}`}
            </span>
        </div>
        <div className="flex gap-1 items-center">
            {Array.from({ length: totalLevels * roundsPerLevel }).map((_, i) => {
                const stepIdx = (currentLevel - 1) * roundsPerLevel + currentRound;
                return (
                    <div 
                        key={i} 
                        className={`w-2 sm:w-3 h-6 sm:h-8 rounded-full transition-all duration-500 ${
                            i + 1 < stepIdx ? 'bg-orange-500' : i + 1 === stepIdx ? 'bg-orange-300 animate-pulse' : 'bg-slate-100'
                        }`}
                    />
                );
            })}
        </div>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-5 mb-16 p-6 sm:p-10 bg-orange-50 rounded-[3rem] sm:rounded-[4rem] border-4 border-dashed border-orange-200 shadow-inner relative w-full max-w-4xl">
        {pattern.map((emoji, i) => (
          <div 
            key={i} 
            className="text-5xl sm:text-8xl animate-float" 
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {emoji}
          </div>
        ))}
        <div className={`w-20 h-20 sm:w-32 sm:h-32 flex items-center justify-center text-5xl sm:text-7xl font-kids border-4 rounded-[1.5rem] sm:rounded-[2.5rem] transition-all duration-500 ${
          isCorrect === true 
            ? 'bg-green-100 border-green-400 text-green-600 scale-110' 
            : isCorrect === false
            ? 'bg-red-100 border-red-400 animate-shake'
            : 'bg-white border-orange-300 text-orange-200 shadow-sm'
        }`}>
          {isCorrect === true ? correctAnswer : '?'}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
        {options.map((emoji, i) => (
          <button
            key={i}
            disabled={isCorrect !== null}
            onClick={() => handleChoice(emoji)}
            className={`w-20 h-20 sm:w-28 sm:h-28 bg-white border-4 rounded-[1.5rem] sm:rounded-[3rem] text-4xl sm:text-6xl transition-all shadow-xl flex items-center justify-center ${
              isCorrect === true
                ? (emoji === correctAnswer ? 'border-green-500 scale-110 bg-green-50' : 'border-slate-100 opacity-30')
                : isCorrect === false && emoji !== correctAnswer
                ? 'opacity-50 grayscale'
                : 'border-orange-400 hover:scale-110 active:scale-95 hover:bg-orange-50 cursor-pointer shadow-lg'
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="h-12 mt-8">
        {isCorrect === true && <h3 className="text-4xl font-kids text-green-500 animate-bounce">{t.correct} ⭐</h3>}
        {isCorrect === false && <h3 className="text-3xl font-kids text-red-400 animate-shake">{t.wrong} ✨</h3>}
      </div>
    </div>
  );
};

export default PatternGame;
