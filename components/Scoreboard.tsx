import React from 'react';
import type { Player } from '../types';
import Fireworks from './Fireworks';

interface ScoreboardProps {
  players: Player[];
  onRestart: () => void;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ players, onRestart }) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winnerScore = sortedPlayers.length > 0 ? sortedPlayers[0].score : 0;
  const winners = sortedPlayers.filter(p => p.score === winnerScore && p.score > 0);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden">
      <Fireworks />
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-sm rounded-xl shadow-2xl p-8 space-y-6 z-10 border border-white/50">
        <h1 className="text-4xl font-bold text-center text-amber-500">ผลการแข่งขัน</h1>
        
        {winners.length > 0 ? (
            <div className="text-center">
                <h2 className="text-2xl font-semibold text-teal-600">
                    {winners.length > 1 ? 'ผู้ชนะร่วม' : 'ผู้ชนะ'}
                </h2>
                <p className="text-3xl font-bold text-pink-500">
                    {winners.map(w => w.name).join(', ')}
                </p>
                <p className="text-xl text-slate-600">ด้วยคะแนน {winnerScore} คะแนน!</p>
            </div>
        ) : (
            <div className="text-center">
                <h2 className="text-2xl font-semibold text-slate-600">ไม่มีผู้ชนะในรอบนี้</h2>
                <p className="text-lg text-slate-500">มาลองเล่นกันอีกรอบนะ!</p>
            </div>
        )}

        <div className="space-y-3 max-h-64 overflow-y-auto">
            {sortedPlayers.map((player, index) => (
                <div key={player.id} className={`p-4 rounded-lg flex justify-between items-center text-lg ${winners.some(w => w.id === player.id) ? 'bg-amber-300/50 border-2 border-amber-400' : 'bg-rose-100/60'}`}>
                    <div className="flex items-center gap-3">
                        <span className="font-bold w-6 text-center text-slate-700">{index + 1}</span>
                        <span className="font-semibold text-slate-800">{player.name}</span>
                    </div>
                    <div>
                        <span className="text-green-600">ผ่าน: {player.score}</span> | <span className="text-red-600">ไม่ผ่าน: {player.fails}</span>
                    </div>
                </div>
            ))}
        </div>

        <button onClick={onRestart} className="w-full bg-pink-400 hover:bg-pink-500 text-white font-bold py-3 text-xl rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100 shadow-lg shadow-pink-500/30">
            เล่นอีกครั้ง
        </button>
      </div>
    </div>
  );
};

export default Scoreboard;