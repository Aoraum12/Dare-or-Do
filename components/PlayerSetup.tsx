import React, { useState } from 'react';
import type { Player } from '../types';

interface PlayerSetupProps {
  players: Player[];
  onAddPlayer: (name: string) => void;
  onStartGame: () => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ players, onAddPlayer, onStartGame }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPlayer(name);
    setName('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white/60 backdrop-blur-sm rounded-xl shadow-2xl p-8 space-y-6 border border-white/50">
        <h1 className="text-4xl font-bold text-center text-pink-500">จับได้ให้ทำ</h1>
        <p className="text-center text-slate-600">เพิ่มผู้เล่นอย่างน้อย 2 คนเพื่อเริ่มเกม</p>
        
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ใส่ชื่อผู้เล่น..."
            className="flex-grow bg-white/70 text-slate-800 placeholder-slate-400 border-2 border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />
          <button type="submit" className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100">
            เพิ่ม
          </button>
        </form>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
          {players.map((player) => (
            <div key={player.id} className="bg-rose-100/70 p-3 rounded-lg flex justify-between items-center animate-fade-in-up">
              <span className="font-semibold text-lg text-slate-700">{player.name}</span>
            </div>
          ))}
        </div>

        {players.length >= 2 && (
          <button onClick={onStartGame} className="w-full bg-teal-400 hover:bg-teal-500 text-white font-bold py-3 text-xl rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100 shadow-lg shadow-teal-500/30">
            เริ่มเกม
          </button>
        )}
      </div>
    </div>
  );
};

export default PlayerSetup;