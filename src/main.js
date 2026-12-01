import { createGame, playMove } from './game.js';

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('../service-worker.js', import.meta.url)).catch(() => {});
}

const boardElement = document.querySelector('#board');
const cells = [...document.querySelectorAll('.cell')];
const turnLabel = document.querySelector('#turn-label');
const turnMark = document.querySelector('#turn-mark');
const turnMessage = document.querySelector('#turn-message');
const roundNote = document.querySelector('#round-note');
const scoreX = document.querySelector('#score-x');
const scoreO = document.querySelector('#score-o');
const scoreDraw = document.querySelector('#score-draw');
const scoreXCard = document.querySelector('#score-x-card');
const scoreOCard = document.querySelector('#score-o-card');
const newGameButton = document.querySelector('#new-game');
const resetScoresButton = document.querySelector('#reset-scores');

const emptyScores = () => ({ X: 0, O: 0, draws: 0 });
function loadScores() {
  try {
    const saved = JSON.parse(localStorage.getItem('tic-tac-toe-scores') || 'null');
    if (saved && ['X', 'O', 'draws'].every((key) => Number.isInteger(saved[key]) && saved[key] >= 0)) return saved;
  } catch { /* Ignore unavailable or malformed local storage. */ }
  return emptyScores();
}

let game = createGame();
let scores = loadScores();
let round = 1;

function saveScores() {
  try { localStorage.setItem('tic-tac-toe-scores', JSON.stringify(scores)); } catch { /* The game still works without storage. */ }
}

function render() {
  cells.forEach((cell, index) => {
    const mark = game.board[index];
    cell.classList.toggle('is-x', mark === 'X');
    cell.classList.toggle('is-o', mark === 'O');
    cell.classList.toggle('is-winning', Boolean(mark && game.winningLine?.includes(index)));
    cell.innerHTML = mark ? `<span class="symbol" aria-hidden="true">${mark === 'X' ? '×' : '○'}</span>` : '';
    cell.disabled = Boolean(mark || game.winner || game.isDraw);
    cell.setAttribute('aria-label', `${index + 1}번 칸, ${mark ? `${mark} 표시` : '비어 있음'}`);
  });

  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draws;
  scoreXCard.classList.toggle('is-active', game.winner === 'X' || (!game.winner && !game.isDraw && game.nextPlayer === 'X'));
  scoreOCard.classList.toggle('is-active', game.winner === 'O' || (!game.winner && !game.isDraw && game.nextPlayer === 'O'));

  if (game.winner) {
    turnLabel.textContent = '라운드 결과';
    turnMark.textContent = game.winner === 'X' ? '×' : '○';
    turnMark.className = `turn-mark mark-${game.winner.toLowerCase()}`;
    turnMessage.textContent = `${game.winner} 승리!`;
    roundNote.innerHTML = `ROUND ${String(round).padStart(2, '0')} <span aria-hidden="true">·</span> ${game.winner}가 이겼어요`;
  } else if (game.isDraw) {
    turnLabel.textContent = '라운드 결과';
    turnMark.textContent = '—';
    turnMark.className = 'turn-mark';
    turnMessage.textContent = '무승부예요';
    roundNote.innerHTML = `ROUND ${String(round).padStart(2, '0')} <span aria-hidden="true">·</span> 다시 한 판!`;
  } else {
    turnLabel.textContent = '현재 차례';
    turnMark.textContent = game.nextPlayer === 'X' ? '×' : '○';
    turnMark.className = `turn-mark mark-${game.nextPlayer.toLowerCase()}`;
    turnMessage.textContent = `${game.nextPlayer} 차례예요`;
    roundNote.innerHTML = `ROUND ${String(round).padStart(2, '0')} <span aria-hidden="true">·</span> ${game.board.some(Boolean) ? '좋은 수를 놓아보세요' : '첫 수를 놓아보세요'}`;
  }
}

boardElement.addEventListener('click', (event) => {
  const cell = event.target.closest('[data-cell]');
  if (!cell) return;
  const previousWinner = game.winner;
  const previousDraw = game.isDraw;
  game = playMove(game, Number(cell.dataset.cell));
  if (!previousWinner && !previousDraw && game.winner) scores[game.winner] += 1;
  if (!previousWinner && !previousDraw && game.isDraw) scores.draws += 1;
  if (game.winner || game.isDraw) saveScores();
  render();
});

newGameButton.addEventListener('click', () => {
  game = createGame();
  round += 1;
  render();
  cells[0].focus();
});

resetScoresButton.addEventListener('click', () => {
  scores = emptyScores();
  saveScores();
  render();
});

render();
