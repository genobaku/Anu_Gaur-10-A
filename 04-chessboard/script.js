const chessboard = document.getElementById('chessboard');
const backRow = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement('div');
    const isDark = (row + col) % 2 === 1;
    square.className = isDark ? 'square dark' : 'square light';

    const piece = document.createElement('span');

    if (row === 0) {
      piece.textContent = backRow[col];
      piece.className = 'black-piece';
      square.appendChild(piece);
    } else if (row === 1) {
      piece.textContent = 'P';
      piece.className = 'black-piece';
      square.appendChild(piece);
    } else if (row === 6) {
      piece.textContent = 'P';
      piece.className = 'white-piece';
      square.appendChild(piece);
    } else if (row === 7) {
      piece.textContent = backRow[col];
      piece.className = 'white-piece';
      square.appendChild(piece);
    }

    chessboard.appendChild(square);
  }
}
