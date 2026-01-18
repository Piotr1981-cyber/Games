
import React, { useState, useEffect } from 'react';
import { ANIMALS, UI_STRINGS } from '../constants';
import { Card, GameProps } from '../types';

const MemoryGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [isWon, setIsWon] = useState(false);
  const [isLevelCleared, setIsLevelCleared] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    initializeLevel(level);
  }, [level]);

  const initializeLevel = (currentLevel: number) => {
    const pairCounts = [3, 6, 8];
    const pairsNeeded = pairCounts[currentLevel - 1];
    const selectedAnimals = [...ANIMALS].sort(() => 0.5 - Math.random()).slice(0, pairsNeeded);
    const gameCards = [...selectedAnimals, ...selectedAnimals]
      .sort(() => 0.5 - Math.random())
      .map((animal, index) => ({
        id: index,
        content: animal,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(gameCards);
    setFlippedIds([]);
    setIsLevelCleared(false);
  };

  const handleCardClick = (id: number) => {
    if (flippedIds.length === 2 || cards[id].isFlipped || cards[id].isMatched || isLevelCleared) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlippedIds = [...flippedIds, id];
    setFlippedIds(newFlippedIds);

    if (newFlippedIds.length === 2) {
      const [firstId, secondId] = newFlippedIds;
      if (newCards[firstId].content === newCards[secondId].content) {
        newCards[firstId].isMatched = true;
        newCards[secondId].isMatched = true;
        setCards(newCards);
        setFlippedIds([]);
        
        if (newCards.every(card => card.isMatched)) {
          setIsLevelCleared(true);
          setTimeout(() => {
            if (level < 3) {
              setLevel(l => l + 1);
            } else {
              setIsWon(true);
              onComplete();
            }
          }, 1500);
        }
      } else {
        setTimeout(() => {
          newCards[firstId].isFlipped = false;
          newCards[secondId].isFlipped = false;
          setCards(newCards);
          setFlippedIds([]);
        }, 1000);
      }
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center">
        <div className="text-9xl mb-8 animate-bounce">🏆</div>
        <h2 className="text-5xl font-kids text-pink-500 mb-4">{t.correct}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Jesteś mistrzem pamięci!' : 'You are a memory master!'} 🌟
        </p>
        <button 
          onClick={() => { setLevel(1); setIsWon(false); }}
          className="bg-pink-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-kids text-pink-500">{t.level} {level}</h3>
        <p className="text-slate-400">{lang === 'pl' ? 'Znajdź wszystkie pary!' : 'Find all the pairs!'}</p>
      </div>
      
      <div className={`grid gap-4 w-full max-w-2xl ${level === 1 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square flex items-center justify-center text-5xl cursor-pointer rounded-2xl transition-all duration-300 transform ${
              card.isFlipped || card.isMatched 
                ? 'bg-white border-4 border-pink-400 rotate-0 shadow-inner' 
                : 'bg-pink-500 border-4 border-pink-700 -rotate-3 hover:scale-105 hover:rotate-0 shadow-lg'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.content : '?'}
          </div>
        ))}
      </div>

      <div className="mt-12 flex gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-3 w-16 rounded-full transition-colors ${i <= level ? 'bg-pink-500' : 'bg-slate-100'}`} />
        ))}
      </div>
    </div>
  );
};

export default MemoryGame;
