interface GameState {
  cells: Cell[];
  player: 'X' | 'O' | '';
  winner: string;
}

interface Cell {
  text: string;
  playable: boolean;
  x: number;
  y: number;
}

export type { GameState, Cell }