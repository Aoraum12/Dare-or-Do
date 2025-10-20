import React from 'react';
import type { Player } from '../types';
import PenaltyCardModal from './PenaltyCardModal';
import PenaltyDrawModal from './PenaltyDrawModal';

interface GameScreenProps {
  players: Player[];
  currentPlayerIndex: number;
  isSelectingCard: boolean;
  isTurnActive: boolean;
  onDrawCard: () => void;
  onEndGame: () => void;
  onNextTurn: () => void;
  onFail: (playerIndex: number) => void;
  showPenaltyModal: boolean;
  currentPenalty: string;
  onPenaltyDone: () => void;
  isPenaltyTime: boolean;
  onDrawPenalty: () => void;
  playersWithFailButton: Set<number>;
  penaltyTakerName: string | undefined;
}

const GameScreen: React.FC<GameScreenProps> = ({
  players,
  currentPlayerIndex,
  isSelectingCard,
  isTurnActive,
  onDrawCard,
  onEndGame,
  onNextTurn,
  onFail,
  showPenaltyModal,
  currentPenalty,
  onPenaltyDone,
  isPenaltyTime,
  onDrawPenalty,
  playersWithFailButton,
  penaltyTakerName,
}) => {
  const currentPlayer = players[currentPlayerIndex];

  const renderMainAction = () => {
    // If it's time to go to the next turn (after a player succeeds)
    if (isTurnActive) {
      const nextPlayer = players[(currentPlayerIndex + 1) % players.length];
      return (
        <div className="text-center flex flex-col items-center justify-center p-4">
          <h2 className="text-3xl font-bold text-teal-600 mb-2">
            ต่อไปเป็นตาของ:
          </h2>
          <p className="text-5xl font-bold text-pink-500 mb-8 animate-pulse">
            {nextPlayer.name}
          </p>
          <button
            onClick={onNextTurn}
            disabled={showPenaltyModal || isPenaltyTime}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 text-2xl rounded-lg shadow-lg transition-transform duration-150 ease-in-out hover:scale-105 active:scale-100 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:transform-none"
          >
            NEXT
          </button>
        </div>
      );
    }
    
    // Default action: Current player draws a card
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-teal-600 mb-2">
          ตาของ:{' '}
          <span className="text-pink-500">{currentPlayer.name}</span>
        </h2>
        <p className="text-slate-600 mb-4">
          กดที่กองการ์ดเพื่อสุ่ม
        </p>
        <button
          onClick={onDrawCard}
          disabled={isSelectingCard || showPenaltyModal || isPenaltyTime}
          className={`relative w-48 h-64 text-white rounded-xl shadow-lg flex items-center justify-center text-4xl font-bold border-4 cursor-pointer transition-all duration-300 hover:-translate-y-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 bg-pink-400 border-pink-200`}
        >
            <span className="transform -rotate-15 text-shadow text-2xl">สุ่มการ์ด</span>
           {isSelectingCard && (
            <div className="absolute inset-0 rounded-xl border-4 border-white animate-ping"></div>
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="relative flex flex-col items-center min-h-screen p-4 space-y-4">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-bold text-pink-500">จับได้ให้ทำ</h1>
        <button onClick={onEndGame} className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2 px-4 rounded-lg transition-transform duration-150 ease-in-out hover:scale-105">
          จบเกม
        </button>
      </div>

      <div className="w-full max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {players.map((player, index) => (
          <div key={player.id} className={`p-3 rounded-lg transition-all duration-300 flex flex-col justify-between shadow-md h-32 ${index === currentPlayerIndex && isTurnActive ? 'bg-amber-300 scale-105 shadow-lg shadow-amber-400/50' : 'bg-white/60 backdrop-blur-sm'}`}>
            <div>
              <p className="font-bold text-lg truncate text-slate-800" title={player.name}>{player.name}</p>
              {player.command && (
                <div className="mt-1 p-1 bg-teal-100/50 rounded-md">
                   <p className="text-xs text-center text-teal-800 font-semibold truncate" title={player.command}>
                     {player.command}
                   </p>
                </div>
              )}
            </div>
            <div className="flex justify-between items-end mt-1">
              <p className="text-sm">
                <span className="text-green-600 font-semibold">ผ่าน: {player.score}</span><br/>
                <span className="text-red-600 font-semibold">ไม่ผ่าน: {player.fails}</span>
              </p>
              <button 
                onClick={() => onFail(index)} 
                className={`bg-rose-500 hover:bg-rose-600 text-white font-bold py-1 px-3 rounded-md transition-opacity duration-300 hover:scale-105 text-xs self-end ${playersWithFailButton.has(index) ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                disabled={!playersWithFailButton.has(index)}
              >
                Fail
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-grow flex flex-col justify-center items-center w-full">
        {renderMainAction()}
      </div>

      <PenaltyDrawModal
        isOpen={isPenaltyTime}
        playerName={penaltyTakerName}
        onDraw={onDrawPenalty}
      />

      <PenaltyCardModal
        isOpen={showPenaltyModal}
        penalty={currentPenalty}
        onDone={onPenaltyDone}
      />
    </div>
  );
};

export default GameScreen;