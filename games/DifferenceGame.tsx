
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const SETS = [
  { items: ['🍕', '🍕', '🍕', '🍔'], odd: '🍔' },
  { items: ['🌲', '🌴', '🌲', '🌲'], odd: '🌴' },
  { items: ['🐱', '🐱', '🐶', '🐱'], odd: '🐶' },
  { items: ['⚽', '🏀', '⚽', '⚽'], odd: '🏀' },
  { items: ['🌹', '🌹', '🌻', '🌹'], odd: '🌻' },
  { items: ['🏠', '⛺', '🏠', '🏠'], odd: '⛺' },
  { items: ['🚀', '🚀', '✈️', '🚀'], odd: '✈️' },
  { items: ['🍎', '🍏', '🍎', '🍎'], odd: '🍏' }
];

const DifferenceGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [displayItems, setDisplayItems] = useState<string[]>([]);
  const [oddItem, setOddItem] = useState('');
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const s = SETS[Math.floor(Math.random() * SETS.length)];
    const count = level === 1 ? 4 : level === 2 ? 6 : 9;
    
    let items = [];
    const normalItem = s.items[0] === s.odd ? s.items[1] : s.items[0];
    
    for (let i = 0; i < count - 1; i++) {
        items.push(normalItem);
    }
    items.push(s.odd);
    
    setOddItem(s.odd);
    setDisplayItems(items.sort(() => Math.random() - 0.5));
  };

  const handleChoice = (item: string) => {
    if (item === oddItem) {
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
        <div className="text-9xl mb-8 animate-bounce">🔍</div>
        <h2 className="text-5xl font-kids text-red-500 mb-4">{lang === 'pl' ? 'BYSTRE OCZKO!' : 'SHARP EYE!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Nic się przed Tobą nie ukryje!' : 'Nothing can hide from you!'} 🕵️
        </p>
        <button 
          onClick={() => { setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-red-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4 w-full">
      <div className="flex justify-between w-full max-w-xl mb-8 font-kids">
        <span className="text-red-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <h3 className="text-2xl sm:text-3xl font-kids text-slate-700 mb-12 text-center">
        {lang === 'pl' ? 'Co tutaj nie pasuje? 🤔' : 'What doesn\'t fit here? 🤔'}
      </h3>

      <div className={`grid gap-4 sm:gap-6 ${level === 1 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {displayItems.map((item, i) => (
          <button
            key={i}
            onClick={() => handleChoice(item)}
            className="w-24 h-24 sm:w-32 sm:h-32 bg-white border-4 border-red-50 rounded-[2rem] sm:rounded-[3rem] text-5xl sm:text-6xl hover:scale-110 active:scale-95 hover:border-red-400 transition-all shadow-lg flex items-center justify-center"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifferenceGame;
