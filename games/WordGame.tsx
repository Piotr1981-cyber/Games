
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const WORDS = {
  pl: [
    [ { word: 'KOT', hint: '🐱' }, { word: 'DOM', hint: '🏠' }, { word: 'SOK', hint: '🧃' }, { word: 'LAS', hint: '🌲' } ],
    [ { word: 'LODY', hint: '🍦' }, { word: 'AUTO', hint: '🚗' }, { word: 'MAMA', hint: '👩‍🦰' }, { word: 'RYBA', hint: '🐟' } ],
    [ { word: 'BALON', hint: '🎈' }, { word: 'SERCE', hint: '❤️' }, { word: 'RAKIETA', hint: '🚀' }, { word: 'SŁOŃCE', hint: '☀️' } ]
  ],
  en: [
    [ { word: 'CAT', hint: '🐱' }, { word: 'DOG', hint: '🐶' }, { word: 'SUN', hint: '☀️' }, { word: 'BUS', hint: '🚌' } ],
    [ { word: 'FISH', hint: '🐟' }, { word: 'HOME', hint: '🏠' }, { word: 'BIRD', hint: '🐦' }, { word: 'TREE', hint: '🌳' } ],
    [ { word: 'APPLE', hint: '🍎' }, { word: 'HEART', hint: '❤️' }, { word: 'PLANE', hint: '✈️' }, { word: 'FLOWER', hint: '🌸' } ]
  ]
};

const WordGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [wordIndex, setWordIndex] = useState(0);
  const [letters, setLetters] = useState<string[]>([]);
  const [assembled, setAssembled] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];
  const currentLevelWords = WORDS[lang][level - 1];
  const currentWordData = currentLevelWords[wordIndex];

  useEffect(() => {
    if (!isWon) initWord();
  }, [level, wordIndex, isWon, lang]);

  const shuffleArray = (array: string[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (shuffled.join('') === array.join('')) return shuffleArray(shuffled);
    return shuffled;
  };

  const initWord = () => {
    const wordArr = currentWordData.word.split('');
    setLetters(shuffleArray(wordArr));
    setAssembled([]);
    setCompleted(false);
  };

  const handleLetterClick = (letter: string, index: number) => {
    if (completed) return;
    
    const nextIndexInAssembled = assembled.length;
    const newAssembled = [...assembled, letter];
    setAssembled(newAssembled);
    
    const newLetters = [...letters];
    newLetters.splice(index, 1);
    setLetters(newLetters);

    if (newAssembled.join('') === currentWordData.word) {
      setCompleted(true);
    } else if (newAssembled.length === currentWordData.word.length) {
      setTimeout(() => initWord(), 800);
    }
  };

  const nextWord = () => {
    if (wordIndex < 3) {
      setWordIndex(w => w + 1);
    } else if (level < 3) {
      setLevel(l => l + 1);
      setWordIndex(0);
    } else {
      setIsWon(true);
      onComplete();
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center">
        <div className="text-9xl mb-8 animate-bounce">📖</div>
        <h2 className="text-5xl font-kids text-green-500 mb-4">{lang === 'pl' ? 'WIELKI PISARZ!' : 'GREAT WRITER!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Znasz już mnóstwo słów!' : 'You know so many words now!'} 🔡
        </p>
        <button 
          onClick={() => { setLevel(1); setWordIndex(0); setIsWon(false); }}
          className="bg-green-500 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4 w-full">
      <div className="flex justify-between w-full max-w-xl mb-4 font-kids">
        <span className="text-green-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.word} {wordIndex + 1}/4</span>
      </div>

      <div className="text-7xl sm:text-9xl mb-10 animate-float bg-slate-50 p-6 sm:p-10 rounded-[4rem] border-4 border-slate-100 shadow-inner">
        {currentWordData.hint}
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 min-h-[100px]">
        {currentWordData.word.split('').map((_, i) => (
          <div
            key={i}
            className={`w-10 h-16 sm:w-16 sm:h-24 border-b-8 flex items-center justify-center text-3xl sm:text-5xl font-kids transition-all duration-300 ${
              assembled[i] ? 'border-green-500 text-green-600 scale-110' : 'border-slate-200 text-transparent'
            }`}
          >
            {assembled[i] || '_'}
          </div>
        ))}
      </div>

      {!completed ? (
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-lg">
          {letters.map((letter, i) => (
            <button
              key={`${letter}-${i}`}
              onClick={() => handleLetterClick(letter, i)}
              className="w-14 h-14 sm:w-20 sm:h-20 bg-white border-4 border-green-400 rounded-2xl text-2xl sm:text-4xl font-kids shadow-lg hover:scale-110 active:scale-95 hover:bg-green-50 text-green-700 flex items-center justify-center"
            >
              {letter}
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center animate-bounce">
          <p className="text-3xl font-kids text-green-500 mb-6">{t.correct} 🎉</p>
          <button
            onClick={nextWord}
            className="bg-green-500 text-white font-bold px-12 py-4 rounded-full shadow-xl hover:scale-105 transition-transform"
          >
            {level === 3 && wordIndex === 3 ? `${t.endGame} 🏆` : `${t.next} ${t.word.toLowerCase()} →`}
          </button>
        </div>
      )}
    </div>
  );
};

export default WordGame;
