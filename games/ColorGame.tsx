
import React, { useState, useEffect } from 'react';
import { COLORS, UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const ColorGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const currentColors = COLORS[lang];
  const colorItems = Object.keys(currentColors);
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [targetColor, setTargetColor] = useState<string>('');
  const [choices, setChoices] = useState<string[]>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generateNewRound();
  }, [level, round, isWon, lang]);

  const generateNewRound = () => {
    const target = colorItems[Math.floor(Math.random() * colorItems.length)];
    setTargetColor(target);
    
    const count = level === 1 ? 4 : level === 2 ? 6 : 8;
    const otherColors = colorItems.filter(c => c !== target).sort(() => 0.5 - Math.random());
    const roundChoices = [target, ...otherColors.slice(0, count - 1)].sort(() => 0.5 - Math.random());
    setChoices(roundChoices);
  };

  const handleChoice = (color: string) => {
    if (color === targetColor) {
      if (round < 3) {
        setRound(r => r + 1);
      } else if (level < 3) {
        setLevel(l => l + 1);
        setRound(1);
      } else {
        setIsWon(true);
        onComplete();
      }
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center">
        <div className="text-9xl mb-8 animate-bounce">🌈</div>
        <h2 className="text-5xl font-kids text-blue-500 mb-4">{lang === 'pl' ? 'KRÓL KOLORÓW!' : 'COLOR KING!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Twoje oko widzi wszystkie barwy tęczy!' : 'You see all the colors of the rainbow!'} 🎨
        </p>
        <button 
          onClick={() => { setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-blue-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-6 w-full">
      <div className="flex justify-between w-full max-w-xl mb-8 px-4 font-kids">
        <span className="text-blue-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="text-center mb-10">
        <p className="text-xl text-slate-400 mb-4 uppercase tracking-widest font-bold">
          {lang === 'pl' ? 'Wskaż kolor:' : 'Pick the color:'}
        </p>
        <div className="inline-block p-10 rounded-[3rem] border-8 border-slate-50 bg-white shadow-xl animate-pulse">
            <h2 className="text-5xl sm:text-6xl font-kids" style={{ color: targetColor === '🔴' ? 'red' : targetColor === '🔵' ? 'blue' : targetColor === '🟢' ? 'green' : targetColor === '🟡' ? 'gold' : targetColor === '🟣' ? 'purple' : 'orange' }}>
                {currentColors[targetColor as keyof typeof currentColors]}
            </h2>
        </div>
      </div>

      <div className={`grid gap-6 w-full max-w-2xl ${level === 1 ? 'grid-cols-2' : level === 2 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {choices.map((emoji) => (
          <button
            key={emoji}
            onClick={() => handleChoice(emoji)}
            className="bg-white border-4 border-slate-50 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 text-6xl sm:text-7xl hover:scale-110 hover:border-blue-400 active:scale-95 transition-all shadow-lg flex items-center justify-center aspect-square"
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="mt-12 flex gap-2">
        {Array.from({ length: 9 }).map((_, i) => {
            const progress = (level - 1) * 3 + round;
            return (
                <div key={i} className={`w-3 sm:w-4 h-3 sm:h-4 rounded-full border-2 transition-all ${i < progress ? 'bg-blue-400 border-blue-500' : 'bg-slate-100 border-slate-200'}`} />
            );
        })}
      </div>
    </div>
  );
};

export default ColorGame;
