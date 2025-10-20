import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Player } from './types';
import PlayerSetup from './components/PlayerSetup';
import AddCommands from './components/AddCommands';
import GameScreen from './components/GameScreen';
import Scoreboard from './components/Scoreboard';
import { COMMAND_CARDS, PENALTY_CARDS } from './constants';
import CommandCardModal from './components/CommandCardModal';

type AnimationState = 'entering' | 'visible' | 'exiting' | 'done';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
  const [animationState, setAnimationState] = useState<AnimationState>('entering');
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [gameCommands, setGameCommands] = useState<string[]>(COMMAND_CARDS);
  
  // Turn and Command State
  const [isTurnActive, setIsTurnActive] = useState(false);
  const [isSelectingCard, setIsSelectingCard] = useState(false);
  const [showCommandModal, setShowCommandModal] = useState(false);
  const [currentCommand, setCurrentCommand] = useState('');

  // Penalty State
  const [showPenaltyModal, setShowPenaltyModal] = useState(false);
  const [currentPenalty, setCurrentPenalty] = useState<string>('');
  const [penaltyTakerIndex, setPenaltyTakerIndex] = useState<number | null>(null);
  const [interruptedPlayerIndex, setInterruptedPlayerIndex] = useState<number | null>(null);

  // UI State
  const [playersWithFailButton, setPlayersWithFailButton] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (gameState === GameState.STARTING) {
      const enterTimer = setTimeout(() => setAnimationState('visible'), 1000); // Animation duration
      const visibleTimer = setTimeout(() => setAnimationState('exiting'), 3000); // 1s in + 2s visible
      const exitTimer = setTimeout(() => {
          setGameState(GameState.PLAYING);
          setAnimationState('done');
      }, 4000); // 1s in + 2s visible + 1s out

      return () => {
        clearTimeout(enterTimer);
        clearTimeout(visibleTimer);
        clearTimeout(exitTimer);
      };
    }
  }, [gameState]);

  const handleAddPlayer = useCallback((name: string) => {
    if (name.trim()) {
      setPlayers(prev => [...prev, { id: Date.now(), name, score: 0, fails: 0 }]);
    }
  }, []);

  const handleStartGame = useCallback(() => {
    if (players.length >= 2) {
      setGameState(GameState.ADD_COMMANDS);
    }
  }, [players.length]);

  const handleAddCustomCommand = useCallback((command: string) => {
    if (command.trim() && !gameCommands.includes(command.trim())) {
      setGameCommands(prev => [...prev, command.trim()]);
    }
  }, [gameCommands]);

  const handleFinishAddingCommands = useCallback(() => {
    setGameState(GameState.STARTING);
    setAnimationState('entering');
  }, []);

  const advanceToNextPlayer = useCallback(() => {
    setCurrentPlayerIndex(prev => (prev + 1) % players.length);
  }, [players.length]);

  const handleDrawCard = useCallback(() => {
    setIsSelectingCard(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * gameCommands.length);
      const newCommand = gameCommands[randomIndex];
      setCurrentCommand(newCommand);
      setShowCommandModal(true);
      setIsSelectingCard(false);
    }, 1500);
  }, [gameCommands]);

  const handleAcknowledgeCommand = useCallback(() => {
    setShowCommandModal(false);
    setPlayers(prev => prev.map((player, index) => 
        index === currentPlayerIndex ? { ...player, command: currentCommand } : player
    ));
    setPlayersWithFailButton(prev => {
        if (prev.has(currentPlayerIndex)) return prev;
        return new Set(prev).add(currentPlayerIndex);
    });
    setIsTurnActive(true);
  }, [currentPlayerIndex, currentCommand]);

  const handleNextTurn = useCallback(() => {
    setPlayers(prev => prev.map((player, index) => 
      index === currentPlayerIndex ? { ...player, score: player.score + 1 } : player
    ));
    setIsTurnActive(false);
    advanceToNextPlayer();
  }, [currentPlayerIndex, advanceToNextPlayer]);

  const handleFail = useCallback((failedPlayerIndex: number) => {
    setPlayers(prev => prev.map((player, index) => {
      if (index === failedPlayerIndex) {
        return {
          ...player,
          score: Math.max(0, player.score - 1), // Decrement pass score
          fails: player.fails + 1,
        };
      }
      return player;
    }));

    // Check if this is an interruption of another player's turn
    if (failedPlayerIndex !== currentPlayerIndex) {
        setInterruptedPlayerIndex(currentPlayerIndex);
    }
    
    setIsTurnActive(false);
    setPenaltyTakerIndex(failedPlayerIndex);
    setGameState(GameState.PENALTY);
  }, [currentPlayerIndex]);
  
  const handleDrawPenalty = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * PENALTY_CARDS.length);
    setCurrentPenalty(PENALTY_CARDS[randomIndex]);
    setGameState(GameState.PLAYING);
    setShowPenaltyModal(true);
  }, []);

  const handlePenaltyDone = useCallback(() => {
    setShowPenaltyModal(false);
    setPenaltyTakerIndex(null);

    if (interruptedPlayerIndex !== null) {
      // Return to the interrupted player's turn (it's now their turn again, but inactive)
      setCurrentPlayerIndex(interruptedPlayerIndex);
      setInterruptedPlayerIndex(null);
    } else {
      // Normal penalty, advance to the next player
      advanceToNextPlayer();
    }
  }, [advanceToNextPlayer, interruptedPlayerIndex]);
  
  const handleEndGame = useCallback(() => {
    setGameState(GameState.FINISHED);
  }, []);
  
  const handleRestart = useCallback(() => {
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setGameState(GameState.SETUP);
    setIsTurnActive(false);
    setPlayersWithFailButton(new Set());
    setShowCommandModal(false);
    setCurrentCommand('');
    setShowPenaltyModal(false);
    setPenaltyTakerIndex(null);
    setInterruptedPlayerIndex(null);
    setGameCommands(COMMAND_CARDS);
  }, []);

  const getAnimationClass = () => {
    switch(animationState) {
        case 'entering': return 'animate-slide-in-right';
        case 'exiting': return 'animate-slide-out-left';
        default: return '';
    }
  };

  const penaltyTaker = penaltyTakerIndex !== null ? players[penaltyTakerIndex] : null;

  const renderContent = () => {
    switch (gameState) {
      case GameState.SETUP:
        return <PlayerSetup players={players} onAddPlayer={handleAddPlayer} onStartGame={handleStartGame} />;
      case GameState.ADD_COMMANDS:
        return (
          <AddCommands
            commands={gameCommands}
            onAddCommand={handleAddCustomCommand}
            onFinish={handleFinishAddingCommands}
          />
        );
      case GameState.STARTING:
        return (
          <div className="flex items-center justify-center h-screen overflow-hidden">
            <h1 className={`text-6xl md:text-8xl font-bold text-pink-500 ${getAnimationClass()}`}>
              จับได้ให้ทำ
            </h1>
          </div>
        );
      case GameState.PLAYING:
      case GameState.PENALTY:
        return (
          <>
            <GameScreen
              players={players}
              currentPlayerIndex={currentPlayerIndex}
              onDrawCard={handleDrawCard}
              onEndGame={handleEndGame}
              isSelectingCard={isSelectingCard}
              isTurnActive={isTurnActive}
              onNextTurn={handleNextTurn}
              onFail={handleFail}
              showPenaltyModal={showPenaltyModal}
              currentPenalty={currentPenalty}
              onPenaltyDone={handlePenaltyDone}
              isPenaltyTime={gameState === GameState.PENALTY}
              onDrawPenalty={handleDrawPenalty}
              playersWithFailButton={playersWithFailButton}
              penaltyTakerName={penaltyTaker?.name}
            />
            <CommandCardModal
              isOpen={showCommandModal}
              command={currentCommand}
              onAcknowledge={handleAcknowledgeCommand}
            />
          </>
        );
      case GameState.FINISHED:
        return <Scoreboard players={players} onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 to-teal-100 text-slate-800 font-sans">
      {renderContent()}
    </div>
  );
};

export default App;