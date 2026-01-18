
import React, { useState, useEffect } from 'react';
import { FRUITS, UI_STRINGS } from '../constants';
import { GameProps } from '../types';

const MathGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1); 
  const [round, setRound] = useState(1);
  const [problem, setProblem] = useState<{ a: number; b: number; result: number; op: string }>({ a: 0, b: 0, result: 0, op: '+' });
  const [options, setOptions] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generateProblem();
  }, [level, round, isWon]);

  const generateProblem = () => {
    let a, b, res, op;

    if (level === 1) {
      a = Math.floor(Math.random() * 5) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      res = a + b;
      op = '+';
    } else if (level === 2) {
      res = Math.floor(Math.random() * 5) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      a = res + b; 
      op = '-';
    } else {
      const isAdd = Math.random() > 0.5;
      if (isAdd) {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        res = a + b;
        op = '+';
      } else {
        res = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        a = res + b;
        op = '-';
      }
    }
    
    const opts = [res];
    while (opts.length < 4) {
      const rand = Math.max(0, res + (Math.floor(Math.random() * 7) - 3));
      if (!opts.includes(rand)) opts.push(rand);
    }
    
    setProblem({ a, b, result: res, op });
    setOptions(opts.sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  };

  const handleChoice = (num: number) => {
    if (isCorrect !== null) return;

    if (num === problem.result) {
      setIsCorrect(true);
      setTimeout(() => {
        if (round < 3) {
          setRound(r => r + 1);
        } else if (level < 3) {
          setLevel(l => l + 1);
          setRound(1);
        } else {
          setIsWon(true);
          onComplete();
        }
      }, 1500);
    } else {
      setIsCorrect(false);
      setTimeout(() => setIsCorrect(null), 800);
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center">
        <div className="text-9xl mb-8 animate-bounce">🥇</div>
        <h2 className="text-5xl font-kids text-yellow-500 mb-4">{lang === 'pl' ? 'MATEMATYCZNY AS!' : 'MATH ACE!'}</h2>
        <p className="text-2xl text-slate-600 mb-8 font-medium">
          {lang === 'pl' ? 'Liczysz jak prawdziwy ekspert!' : 'You count like a real expert!'} 🧮
        </p>
        <button 
          onClick={() => { setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-yellow-400 text-white font-bold px-10 py-4 rounded-full hover:scale-105 transition-all shadow-xl"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-4">
      <div className="flex justify-between w-full max-w-xl mb-8 px-4 font-kids">
        <span className="text-yellow-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12 items-center bg-slate-50 p-6 sm:p-10 rounded-[4rem] border-4 border-dashed border-slate-200 shadow-inner">
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            {Array.from({ length: problem.a }).map((_, i) => (
              <span key={i} className="text-2xl sm:text-3xl animate-float">{FRUITS[0]}</span>
            ))}
          </div>
          <span className="text-3xl sm:text-4xl font-kids mt-4 bg-white px-6 py-2 rounded-2xl shadow-sm border border-slate-100">{problem.a}</span>
        </div>

        <span className="text-4xl sm:text-6xl font-kids text-slate-400">{problem.op}</span>

        <div className="flex flex-col items-center">
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            {Array.from({ length: problem.b }).map((_, i) => (
              <span key={i} className="text-2xl sm:text-3xl animate-float" style={{ animationDelay: '0.5s' }}>{FRUITS[1]}</span>
            ))}
          </div>
          <span className="text-3xl sm:text-4xl font-kids mt-4 bg-white px-6 py-2 rounded-2xl shadow-sm border border-slate-100">{problem.b}</span>
        </div>

        <span className="text-4xl sm:text-6xl font-kids text-slate-400">=</span>
        <div className={`w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-4xl sm:text-6xl font-kids border-4 rounded-3xl transition-all ${
            isCorrect === true ? 'bg-green-100 border-green-400 text-green-600' : 'bg-white border-yellow-300 text-yellow-200'
        }`}>
            {isCorrect === true ? problem.result : '?'}
        </div>
      </div>

      <div className="flex gap-4 md:gap-8 mb-8">
        {options.map((opt) => (
          <button
            key={opt}
            disabled={isCorrect !== null}
            onClick={() => handleChoice(opt)}
            className={`w-16 h-16 sm:w-24 sm:h-24 bg-white border-4 rounded-[1.5rem] sm:rounded-[2rem] text-2xl sm:text-4xl font-kids transition-all shadow-xl flex items-center justify-center ${
                isCorrect === true && opt === problem.result ? 'border-green-500 scale-110 bg-green-50' : 'border-yellow-400 hover:scale-110 active:scale-95'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="h-12">
        {isCorrect === true && <p className="text-3xl font-kids text-green-500 animate-bounce">{t.correct} 🍉</p>}
        {isCorrect === false && <p className="text-2xl font-kids text-red-400 animate-shake">{t.wrong} 🍋</p>}
      </div>
    </div>
  );
};

export default MathGame;
