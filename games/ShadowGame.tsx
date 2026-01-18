
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const OBJECTS = [
  { icon: '✈️', name: { en: 'Airplane', pl: 'Samolot' } },
  { icon: '🚗', name: { en: 'Car', pl: 'Auto' } },
  { icon: '🚢', name: { en: 'Ship', pl: 'Statek' } },
  { icon: '🚲', name: { en: 'Bike', pl: 'Rower' } },
  { icon: '🚀', name: { en: 'Rocket', pl: 'Rakieta' } },
  { icon: '🚂', name: { en: 'Train', pl: 'Pociąg' } },
  { icon: '🚁', name: { en: 'Helicopter', pl: 'Helikopter' } },
  { icon: '🚜', name: { en: 'Tractor', pl: 'Traktor' } },
  { icon: '🐘', name: { en: 'Elephant', pl: 'Słoń' } },
  { icon: '🦕', name: { en: 'Dinosaur', pl: 'Dinozaur' } },
  { icon: '🦉', name: { en: 'Owl', pl: 'Sowa' } },
  { icon: '🦒', name: { en: 'Giraffe', pl: 'Żyrafa' } }
];

const ShadowGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(OBJECTS[0]);
  const [choices, setChoices] = useState<typeof OBJECTS>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const next = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    setTarget(next);
    
    const count = level === 1 ? 4 : level === 2 ? 8 : 12;
    const pool = [...OBJECTS].filter(obj => obj.icon !== next.icon).sort(() => Math.random() - 0.5);
    setChoices([...pool.slice(0, count - 1), next].sort(() => Math.random() - 0.5));
  };

  const handleChoice = (obj: typeof OBJECTS[0]) => {
    if (obj.icon === target.icon) {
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
        <div className="text-9xl mb-8 animate-bounce">👤</div>
        <h2 className="text-5xl font-kids text-teal-600 mb-4">{lang === 'pl' ? 'MISTRZ CIENI!' : 'SHADOW MASTER!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Nikt nie ukryje się przed Twoim wzrokiem!' : 'Nobody can hide from your sharp eyes!'} 👻
        </p>
        <button 
          onClick={() => { setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-teal-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4 w-full">
      <div className="flex justify-between w-full max-w-xl mb-4 font-kids">
        <span className="text-teal-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="text-center mb-10">
        <p className="text-xl text-slate-400 mb-6 font-medium">
          {lang === 'pl' ? 'Dopasuj obrazek do cienia:' : 'Match the picture to the shadow:'}
        </p>
        <div className="inline-block p-10 sm:p-12 bg-white border-8 border-slate-50 rounded-[3rem] sm:rounded-[4rem] shadow-xl relative">
          <span 
            className="text-8xl sm:text-9xl block select-none" 
            style={{ filter: 'brightness(0)', WebkitFilter: 'brightness(0)' }}
          >
            {target.icon}
          </span>
        </div>
      </div>

      <div className={`grid gap-4 w-full max-w-2xl ${level === 1 ? 'grid-cols-2' : level === 2 ? 'grid-cols-4' : 'grid-cols-4 sm:grid-cols-6'}`}>
        {choices.map((obj) => (
          <button
            key={obj.icon}
            onClick={() => handleChoice(obj)}
            className="aspect-square bg-white border-4 border-teal-50 rounded-[1.5rem] sm:rounded-[2rem] text-5xl hover:scale-110 active:scale-95 hover:border-teal-400 shadow-lg transition-all flex items-center justify-center"
          >
            {obj.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShadowGame;
