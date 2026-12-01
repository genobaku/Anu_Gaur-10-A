const board = document.getElementById('board');
const rollBtn = document.getElementById('rollBtn');
const resetBtn = document.getElementById('resetBtn');
const diceText = document.getElementById('diceText');
const statusText = document.getElementById('statusText');

const ladders = { 4: 25, 28: 56, 51: 67, 70: 92 };
const snakes = { 37: 15, 62: 18, 84: 42, 98: 79 };

let position = 1;
let gameOver = false;

function createBoard() {
  board.innerHTML = '';

  for (let row = 9; row >= 0; row--) {
    for (let col = 0; col < 10; col++) {
      const number = row % 2 === 1 ? row * 10 + (10 - col) : row * 10 + col + 1;
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.num = number;
      cell.textContent = number;

      if (ladders[number]) {
        cell.classList.add('ladder');
      }
      if (snakes[number]) {
        cell.classList.add('snake');
      }

      board.appendChild(cell);
    }
  }
}

function updatePlayerCell() {
  const cells = document.querySelectorAll('.cell');
  for (let i = 0; i < cells.length; i++) {
    const cellNum = Number(cells[i].dataset.num);
    if (cellNum === position) {
      cells[i].classList.add('player');
    } else {
      cells[i].classList.remove('player');
    }
  }
}

rollBtn.addEventListener('click', function () {
  if (gameOver) {
    return;
  }

  const dice = Math.floor(Math.random() * 6) + 1;
  diceText.textContent = 'Dice: ' + dice;

  if (position + dice <= 100) {
    position = position + dice;
  }

  let message = 'Position: ' + position;

  if (ladders[position]) {
    position = ladders[position];
    message = 'Ladder! Moved to ' + position;
  } else if (snakes[position]) {
    position = snakes[position];
    message = 'Snake! Moved to ' + position;
  }

  if (position === 100) {
    message = 'You reached 100 and won!';
    gameOver = true;
  }

  statusText.textContent = message;
  updatePlayerCell();
});

resetBtn.addEventListener('click', function () {
  position = 1;
  gameOver = false;
  diceText.textContent = 'Dice: -';
  statusText.textContent = 'Position: 1';
  updatePlayerCell();
});

createBoard();
updatePlayerCell();
