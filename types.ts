export enum GameState {
  SETUP = 'SETUP',
  ADD_COMMANDS = 'ADD_COMMANDS',
  STARTING = 'STARTING',
  PLAYING = 'PLAYING',
  PENALTY = 'PENALTY',
  FINISHED = 'FINISHED',
}

export interface Player {
  id: number;
  name: string;
  score: number;
  fails: number;
  command?: string;
}