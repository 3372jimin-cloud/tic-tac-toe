const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createGame() {
  return {
    board: Array(9).fill(null),
    nextPlayer: 'X',
    winner: null,
    isDraw: false,
    winningLine: null,
  };
}

export function playMove(game, cell) {
  if (!Number.isInteger(cell) || cell < 0 || cell > 8 || game.board[cell] !== null || game.winner || game.isDraw) {
    return game;
  }

  const board = [...game.board];
  const player = game.nextPlayer;
  board[cell] = player;
  const winningLine = WINNING_LINES.find((line) => line.every((index) => board[index] === player)) ?? null;
  const isDraw = !winningLine && board.every((mark) => mark !== null);

  return {
    board,
    nextPlayer: player === 'X' ? 'O' : 'X',
    winner: winningLine ? player : null,
    isDraw,
    winningLine,
  };
}
