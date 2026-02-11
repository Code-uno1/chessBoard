let size = 8;
let board = "";

for (let row = 0; row < size; row++) {
  for (let col = 0; col < size; col++) {
    // If row+col is even → "#", else " "
    if ((row + col) % 2 === 0) {
      board += "#";
    } else {
      board += " ";
    }
  }
  board += "\n"; // new line at the end of each row
}

console.log(board);

