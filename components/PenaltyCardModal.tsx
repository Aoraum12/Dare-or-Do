import React from 'react';

interface PenaltyCardModalProps {
  isOpen: boolean;
  penalty: string;
  onDone: () => void;
}

const PenaltyCardModal: React.FC<PenaltyCardModalProps> = ({ isOpen, penalty, onDone }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-gradient-to-br from-white to-rose-50 border-2 border-rose-400 rounded-2xl shadow-2xl shadow-rose-500/20 w-full max-w-md p-8 text-center space-y-6 transform transition-all scale-95 animate-zoom-in">
        <h2 className="text-xl font-semibold text-rose-500">บทลงโทษ!</h2>
        <p className="text-3xl md:text-4xl font-bold min-h-[100px] flex items-center justify-center text-slate-800">{penalty}</p>
        <button onClick={onDone} className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-lg py-3 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100">
          NEXT
        </button>
      </div>
    </div>
  );
};

export default PenaltyCardModal;