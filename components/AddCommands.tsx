import React, { useState } from 'react';

interface AddCommandsProps {
  commands: string[];
  onAddCommand: (command: string) => void;
  onFinish: () => void;
}

const AddCommands: React.FC<AddCommandsProps> = ({ commands, onAddCommand, onFinish }) => {
  const [command, setCommand] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCommand(command);
    setCommand('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white/60 backdrop-blur-sm rounded-xl shadow-2xl p-8 space-y-6 border border-white/50">
        <h1 className="text-3xl font-bold text-center text-pink-500">เพิ่มคำสั่งเพิ่มเติม</h1>
        <p className="text-center text-slate-600">เพิ่มคำสั่งของคุณเองเพื่อเพิ่มความสนุก!</p>
        
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="เพิ่มคำสั่งใหม่..."
            className="flex-grow bg-white/70 text-slate-800 placeholder-slate-400 border-2 border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />
          <button type="submit" className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100">
            เพิ่ม
          </button>
        </form>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-2 border-t border-b border-slate-200 py-4">
          <h2 className="text-lg font-semibold text-slate-700 mb-2">รายการคำสั่งทั้งหมด:</h2>
          {commands.map((cmd, index) => (
            <div key={index} className="bg-rose-100/70 p-3 rounded-lg flex justify-between items-center animate-fade-in-up">
              <span className="text-md text-slate-700">{cmd}</span>
            </div>
          ))}
        </div>

        <button onClick={onFinish} className="w-full bg-teal-400 hover:bg-teal-500 text-white font-bold py-3 text-xl rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100 shadow-lg shadow-teal-500/30">
          เริ่มเล่น
        </button>
      </div>
    </div>
  );
};

export default AddCommands;