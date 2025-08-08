const cells = document.querySelectorAll('.cell');
const turnDisplay = document.getElementById('turn');
const winnerText = document.getElementById('winnerText');
const winnerMessage = document.getElementById('winnerMessage');
const clickSound = document.getElementById('clickSound');
const resetBtn = document.getElementById('resetBtn');

let currentPlayer = 'X';
let board = Array(9).fill(null);
let gameActive = true;

// All winning combinations
const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Handle click on each cell
cells.forEach(cell => {
  cell.addEventListener('click', handleClick);
});

function handleClick(e) {
  const index = e.target.dataset.index;

  // Play sound
  clickSound.currentTime = 0;
  clickSound.play();

  if (board[index] || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    gameActive = false;
    showWinner(currentPlayer);
  } else if (board.every(cell => cell !== null)) {
    gameActive = false;
    showWinner('Draw');
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    turnDisplay.textContent = `Turn: ${currentPlayer}`;
  }
}

function checkWinner() {
  return winCombos.some(combo => {
    return combo.every(index => board[index] === currentPlayer);
  });
}

function showWinner(player) {
  if (player === 'Draw') {
    winnerText.textContent = "It's a Draw!";
    document.getElementById('happyGif').style.display = 'none';
  } else {
    winnerText.textContent = `${player} Wins! 🎉`;
    document.getElementById('happyGif').style.display = 'block';
  }
  winnerMessage.style.display = 'block';
}

// Reset game
resetBtn.addEventListener('click', () => {
  board = Array(9).fill(null);
  gameActive = true;
  currentPlayer = 'X';
  turnDisplay.textContent = `Turn: ${currentPlayer}`;
  cells.forEach(cell => cell.textContent = '');
  winnerMessage.style.display = 'none';
});
