import React from 'react';

interface CommandCardModalProps {
  isOpen: boolean;
  command: string;
  onAcknowledge: () => void;
}

const CommandCardModal: React.FC<CommandCardModalProps> = ({ isOpen, command, onAcknowledge }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-gradient-to-br from-white to-rose-50 border-2 border-pink-300 rounded-2xl shadow-2xl shadow-pink-500/20 w-full max-w-md p-8 text-center space-y-6 transform transition-all scale-95 animate-zoom-in">
        <h2 className="text-xl font-semibold text-pink-500">คำสั่ง!</h2>
        <p className="text-3xl md:text-4xl font-bold min-h-[100px] flex items-center justify-center text-slate-800">{command}</p>
        <div className="flex justify-center gap-4">
          <button onClick={onAcknowledge} className="w-full bg-pink-400 hover:bg-pink-500 text-white font-bold text-lg py-3 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100">
            ถัดไป
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommandCardModal;