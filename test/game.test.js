import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, playMove } from '../src/game.js';

test('starts with an empty board and X to play', () => {
  const game = createGame();
  assert.deepEqual(game.board, Array(9).fill(null));
  assert.equal(game.nextPlayer, 'X');
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, false);
});

test('a legal move places the mark and passes the turn', () => {
  const next = playMove(createGame(), 4);
  assert.equal(next.board[4], 'X');
  assert.equal(next.nextPlayer, 'O');
});

test('occupied or out-of-range cells are rejected without changing the game', () => {
  const game = playMove(createGame(), 0);
  assert.equal(playMove(game, 0), game);
  assert.equal(playMove(game, -1), game);
  assert.equal(playMove(game, 9), game);
});

test('detects a winning row and records its cells', () => {
  let game = createGame();
  for (const cell of [0, 3, 1, 4, 2]) game = playMove(game, cell);
  assert.equal(game.winner, 'X');
  assert.deepEqual(game.winningLine, [0, 1, 2]);
});

test('detects a draw when the board fills without a winner', () => {
  let game = createGame();
  for (const cell of [0, 1, 2, 4, 3, 5, 7, 6, 8]) game = playMove(game, cell);
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, true);
});

test('does not allow moves after a win', () => {
  let game = createGame();
  for (const cell of [0, 3, 1, 4, 2]) game = playMove(game, cell);
  assert.equal(playMove(game, 8), game);
  assert.equal(game.board[8], null);
});
