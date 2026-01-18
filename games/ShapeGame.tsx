
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const SHAPES_DATA = {
  pl: [
    { name: 'Koło', icon: '⭕' }, { name: 'Kwadrat', icon: '🟦' }, { name: 'Trójkąt', icon: '🔺' },
    { name: 'Serce', icon: '❤️' }, { name: 'Gwiazda', icon: '⭐' }, { name: 'Diament', icon: '💎' },
    { name: 'Chmura', icon: '☁️' }, { name: 'Księżyc', icon: '🌙' }, { name: 'Słońce', icon: '☀️' },
    { name: 'Kwiatek', icon: '🌸' }, { name: 'Motyl', icon: '🦋' }, { name: 'Jabłko', icon: '🍎' }
  ],
  en: [
    { name: 'Circle', icon: '⭕' }, { name: 'Square', icon: '🟦' }, { name: 'Triangle', icon: '🔺' },
    { name: 'Heart', icon: '❤️' }, { name: 'Star', icon: '⭐' }, { name: 'Diamond', icon: '💎' },
    { name: 'Cloud', icon: '☁️' }, { name: 'Moon', icon: '🌙' }, { name: 'Sun', icon: '☀️' },
    { name: 'Flower', icon: '🌸' }, { name: 'Butterfly', icon: '🦋' }, { name: 'Apple', icon: '🍎' }
  ]
};

const ShapeGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const currentPool = SHAPES_DATA[lang];
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(currentPool[0]);
  const [choices, setChoices] = useState<typeof currentPool>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const count = level === 1 ? 6 : level === 2 ? 9 : 12;
    const pool = [...currentPool].sort(() => Math.random() - 0.5).slice(0, count);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setTarget(next);
    setChoices(pool.sort(() => Math.random() - 0.5));
  };

  const handleChoice = (shape: typeof currentPool[0]) => {
    if (shape.name === target.name) {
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
        <div className="text-9xl mb-8 animate-bounce">📐</div>
        <h2 className="text-5xl font-kids text-purple-600 mb-4">{lang === 'pl' ? 'MISTRZ FIGUR!' : 'SHAPE MASTER!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Rozpoznajesz każdy kształt bezbłędnie!' : 'You identify every shape perfectly!'} 💠
        </p>
        <button 
          onClick={() => { setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-purple-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4 w-full">
      <div className="flex justify-between w-full max-w-xl mb-8 font-kids">
        <span className="text-purple-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="mb-10 text-center">
        <p className="text-xl text-slate-400 mb-2 uppercase tracking-widest font-bold">
          {lang === 'pl' ? 'Znajdź kształt:' : 'Find the shape:'}
        </p>
        <div className="inline-block px-10 py-4 bg-purple-50 rounded-3xl border-4 border-purple-200 shadow-inner">
            <h2 className="text-4xl sm:text-5xl font-kids text-purple-600">{target.name}</h2>
        </div>
      </div>

      <div className={`grid gap-4 w-full max-w-2xl ${level === 1 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {choices.map((shape) => (
          <button
            key={shape.name}
            onClick={() => handleChoice(shape)}
            className="aspect-square flex items-center justify-center text-6xl rounded-[1.5rem] sm:rounded-[2.5rem] border-4 bg-white border-slate-50 hover:border-purple-300 hover:scale-110 active:scale-95 shadow-lg transition-all"
          >
            {shape.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShapeGame;
