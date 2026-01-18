
import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { GAMES, UI_STRINGS } from './constants';
import { GameType, Language } from './types';
import MemoryGame from './games/MemoryGame';
import MathGame from './games/MathGame';
import ColorGame from './games/ColorGame';
import WordGame from './games/WordGame';
import ShapeGame from './games/ShapeGame';
import PatternGame from './games/PatternGame';
import ShadowGame from './games/ShadowGame';
import DifferenceGame from './games/DifferenceGame';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [score, setScore] = useState(0);
  const [lang, setLang] = useState<Language>('pl');

  const t = UI_STRINGS[lang];

  const handleGameComplete = (points: number = 10) => {
    setScore(s => s + points);
  };

  const closeGame = () => {
    setActiveGame(null);
  };

  const renderGame = () => {
    const props = { lang, onComplete: () => handleGameComplete(10) };
    switch (activeGame) {
      case 'memory': return <MemoryGame {...props} />;
      case 'math': return <MathGame {...props} />;
      case 'colors': return <ColorGame {...props} />;
      case 'words': return <WordGame {...props} onComplete={() => handleGameComplete(20)} />;
      case 'shapes': return <ShapeGame {...props} />;
      case 'patterns': return <PatternGame {...props} onComplete={() => handleGameComplete(30)} onExit={closeGame} />;
      case 'shadows': return <ShadowGame {...props} />;
      case 'differences': return <DifferenceGame {...props} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      <header className="bg-white border-b-4 border-yellow-400 p-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveGame(null)}
          >
            <div className="text-4xl group-hover:rotate-12 transition-transform">🚀</div>
            <h1 className="text-2xl md:text-3xl font-kids text-sky-600 hidden sm:block">Super Games!</h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex bg-slate-100 rounded-full p-1 border border-slate-200">
              <button 
                onClick={() => setLang('pl')}
                className={`px-3 py-1 rounded-full text-sm font-bold transition-all ${lang === 'pl' ? 'bg-white shadow-md scale-105' : 'opacity-50'}`}
              >
                🇵🇱 PL
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-white shadow-md scale-105' : 'opacity-50'}`}
              >
                🇺🇸 EN
              </button>
            </div>

            <div className="bg-yellow-100 px-3 sm:px-4 py-2 rounded-full border-2 border-yellow-400 font-bold flex items-center gap-2 whitespace-nowrap">
              <span className="text-xl">⭐</span>
              <span className="text-sm sm:text-lg">{score} {t.points}</span>
            </div>

            {activeGame && (
              <button 
                onClick={closeGame}
                className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 sm:px-6 py-2 rounded-full shadow-lg transition-all"
              >
                {t.back}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {!activeGame ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
            <div className="col-span-full text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-kids text-slate-700 mb-2">{t.greeting}</h2>
              <p className="text-slate-500 font-medium">{t.subGreeting}</p>
            </div>
            
            {GAMES.map((game) => (
              <button
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className={`${game.color} rounded-3xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all group flex flex-col items-center text-center`}
              >
                <div className="text-6xl mb-4 group-hover:scale-125 transition-transform animate-float">
                  {game.icon}
                </div>
                <h3 className="text-xl font-kids text-white mb-2">{game.title[lang]}</h3>
                <p className="text-white/90 text-sm font-medium">{game.description[lang]}</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] p-4 sm:p-8 shadow-2xl border-b-8 border-slate-200 min-h-[500px] flex flex-col">
             <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl sm:text-3xl font-kids text-slate-700">{GAMES.find(g => g.id === activeGame)?.title[lang]}</h2>
                <div className="text-4xl">{GAMES.find(g => g.id === activeGame)?.icon}</div>
             </div>
             <div className="flex-1">
               {renderGame()}
             </div>
          </div>
        )}
      </main>

      <footer className="mt-12 p-8 text-center text-slate-400 border-t border-slate-200">
        <p>{t.footer}</p>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
