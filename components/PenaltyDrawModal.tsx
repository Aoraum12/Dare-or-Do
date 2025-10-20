import React from 'react';

interface PenaltyDrawModalProps {
  isOpen: boolean;
  playerName: string | undefined;
  onDraw: () => void;
}

const PenaltyDrawModal: React.FC<PenaltyDrawModalProps> = ({ isOpen, playerName, onDraw }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-gradient-to-br from-white to-rose-50 border-2 border-rose-400 rounded-2xl shadow-2xl shadow-rose-500/20 w-full max-w-md p-8 text-center space-y-6 transform transition-all scale-95 animate-zoom-in">
        <h2 className="text-2xl font-bold text-rose-500">{playerName ? `${playerName} ไม่ผ่าน!` : 'คุณไม่ผ่าน!'}</h2>
        <p className="text-slate-600">เตรียมรับบทลงโทษ...</p>
        <div className="flex justify-center">
            <div className="relative w-32 h-44 bg-slate-700 text-white rounded-lg shadow-lg flex items-center justify-center text-xl font-bold border-4 border-slate-500">
                <span className="transform -rotate-15">บทลงโทษ</span>
            </div>
        </div>
        <button onClick={onDraw} className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold text-lg py-3 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100">
          สุ่มบทลงโทษ
        </button>
      </div>
    </div>
  );
};

export default PenaltyDrawModal;