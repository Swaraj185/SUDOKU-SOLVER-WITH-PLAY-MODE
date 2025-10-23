const grid = document.getElementById("sudoku-grid");
let timerInterval;
let startTime;
let playModeSolution = null;

const predefinedPuzzles = [
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  "003020600900305001001806400008102900700000008006708200002609500800203009005010300",
  "200080300060070084030500209000105408000000000402706000301007040720040060004010003"
];

function createGrid() {
  grid.innerHTML = "";
  for (let row = 0; row < 9; row++) {
    const tr = document.createElement("tr");
    for (let col = 0; col < 9; col++) {
      const td = document.createElement("td");
      if (row % 3 === 0) td.classList.add("bold-border-top");
      if (col % 3 === 0) td.classList.add("bold-border-left");

      const input = document.createElement("input");
      input.type = "number";
      input.min = 1;
      input.max = 9;
      input.oninput = (e) => {
        if (e.target.value < 1 || e.target.value > 9) e.target.value = '';
        validateGrid();
      };
      td.appendChild(input);
      tr.appendChild(td);
    }
    grid.appendChild(tr);
  }
}

function validateGrid() {
  const inputs = [...grid.getElementsByTagName("input")];
  inputs.forEach(input => input.classList.remove("invalid"));
  let valid = true;
  const board = getBoard();

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      let val = board[r][c];
      if (val === 0) continue;
      board[r][c] = 0;
      if (!isValid(board, r, c, val)) {
        inputs[r * 9 + c].classList.add("invalid");
        valid = false;
      }
      board[r][c] = val;
    }
  }

  return valid;
}

function getBoard() {
  const inputs = grid.getElementsByTagName("input");
  const board = [];
  for (let i = 0; i < 9; i++) {
    board.push([]);
    for (let j = 0; j < 9; j++) {
      const val = parseInt(inputs[i * 9 + j].value);
      board[i].push(val >= 1 && val <= 9 ? val : 0);
    }
  }
  return board;
}

function setBoard(board, lock = false) {
  const inputs = grid.getElementsByTagName("input");
  for (let i = 0; i < 81; i++) {
    const row = Math.floor(i / 9);
    const col = i % 9;
    inputs[i].value = board[row][col] || '';
    inputs[i].disabled = lock && board[row][col] !== 0;
    inputs[i].classList.remove("invalid", "filled");
    if (lock && board[row][col]) {
      inputs[i].classList.add("filled");
    }
  }
}

function isValid(board, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
    const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
    const boxCol = 3 * Math.floor(col / 3) + (i % 3);
    if (board[boxRow][boxCol] === num) return false;
  }
  return true;
}

function solve(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            if (solve(board)) return true;
            board[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function solveSudoku() {
  if (!validateGrid()) {
    alert("Please fix invalid entries.");
    return;
  }

  const board = getBoard();
  const emptyCells = board.flat().filter(v => v === 0).length;
  const difficulty = Math.round((emptyCells / 81) * 100);
  document.getElementById("difficulty").innerText = `Estimated Difficulty: ${difficulty}%`;

  if (solve(board)) {
    setBoard(board);
    stopTimer();
  } else {
    alert("No solution found.");
  }
}

function resetBoard() {
  setBoard([...Array(9)].map(() => Array(9).fill(0)));
  document.getElementById("difficulty").innerText = '';
  document.getElementById("timer").innerText = '';
  stopTimer();
  playModeSolution = null;
}

function startPlayMode() {
  const random = Math.floor(Math.random() * predefinedPuzzles.length);
  const puzzle = predefinedPuzzles[random].split('').map(Number);
  const board = [];
  for (let i = 0; i < 9; i++) {
    board.push(puzzle.slice(i * 9, i * 9 + 9));
  }
  setBoard(board, true);

  playModeSolution = JSON.parse(JSON.stringify(board));
  solve(playModeSolution);

  startTimer();
}

function checkPlayModeSolution() {
  if (!playModeSolution) {
    alert("⚠️ Check button works only in Play Mode.");
    return;
  }

  const current = getBoard();
  let correct = true;
  const inputs = grid.getElementsByTagName("input");

  for (let i = 0; i < 81; i++) {
    const row = Math.floor(i / 9);
    const col = i % 9;
    const input = inputs[i];

    input.classList.remove("invalid");

    if (playModeSolution[row][col] !== current[row][col]) {
      input.classList.add("invalid");
      correct = false;
    }
  }

  if (correct) {
    alert("✅ Congratulations! You solved it correctly.");
    stopTimer();
  } else {
    alert("❌ There are errors in your solution.");
  }
}

function startTimer() {
  clearInterval(timerInterval);
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const diff = Math.floor((Date.now() - startTime) / 1000);
    const mins = String(Math.floor(diff / 60)).padStart(2, '0');
    const secs = String(diff % 60).padStart(2, '0');
    document.getElementById("timer").innerText = `⏱️ Time: ${mins}:${secs}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

createGrid();
