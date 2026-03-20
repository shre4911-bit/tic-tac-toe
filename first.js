let boxes = document.querySelectorAll(".box");
let board = document.getElementById("board");
let reset = document.getElementById("reset");
let status = document.getElementById("status");
let turn = true;
let gameOver = false;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const checkWin = () => {
  const values = Array.from(boxes).map((box) => box.textContent.trim());

  for (const combo of winningCombinations) {
    const [a, b, c] = combo;
    if (values[a] && values[a] === values[b] && values[a] === values[c]) {
      gameOver = true;
      status.textContent = `${values[a]} wins!`;
      return;
    }
  }

  if (values.every((v) => v !== "")) {
    gameOver = true;
    status.textContent = "Tie!";
  } else {
    status.textContent = `Next: ${turn ? 'X' : 'O'}`;
  }
};

status.textContent = "Next: X";

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameOver || box.textContent.trim() !== "") return;

    box.textContent = turn ? "X" : "O";
    turn = !turn;

    checkWin();
  });
});

reset.addEventListener("click", () => {
  boxes.forEach((box) => (box.textContent = ""));
  turn = true;
  gameOver = false;
  status.textContent = "Next: X";
});
 
