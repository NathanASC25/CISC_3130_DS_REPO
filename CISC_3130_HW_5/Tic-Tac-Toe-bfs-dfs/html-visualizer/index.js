let count = 0;
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

let winningHeader = document.getElementById("WinDecision");

let restartHeader = document.getElementById("RestartSuggestion");

// Four Functions where turnHeader belongs: Start, makeMove, htmlboard.addEventListener, and Restart

let turnHeader = document.getElementById("TurnState");

let gameCommenced = false;

class GameState {
  constructor() {
    // First Move Starts at 0, Last Move ends when count is 8. The winner must be decided by then.
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";

      turnHeader.innerHTML = "Turn: " + data.whichPlayer;

    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}

const startButton = document.getElementsByClassName("strbtn")[0];

const restartButton = document.getElementsByClassName("RestartBtn")[0];

let data = {};

function startmyGame() {
  return new GameState();
}

startButton.addEventListener("click", function (e) {

  if (gameCommenced) {

    console.log("Game has already begun.");

    return;

  }

  gameCommenced = true;

  e.stopPropagation();
  console.log("Start button clicked", e);

  data = new GameState();

  turnHeader.innerHTML = "Turn: " + data.whichPlayer;

  console.log("Game state initialized", data);

  //
});

restartButton.addEventListener("click", function (e) {

  e.stopPropagation();

  console.log("Restart button clicked", e);

  winningHeader.innerHTML = "";

  restartHeader.innerHTML = "";

  //htmlboard.innerHTML = "";

  // Prompted Gemini to clear cell text data while preserving the 3 x 3 table structure

  const cells = document.querySelectorAll(".board tr td");

  cells.forEach(cell => {

    cell.textContent = "";

  });

  // Self-Attempt to Clear cells

  // for (let i = 0; i < 3; i += 1) {

  //   for (let j = 0; j < 3; j += 1) {

  //     let elementClass = "" + i + j;

  //     let element = htmlboard.getElementsByClassName(elementClass);

  //     console.log(element);

  //     if (element.innerHTML !== "") {

  //       element.innerHTML = ""; 
      
  //     }

  //   }

  // }

  data.reset();

  turnHeader.innerHTML = "Turn: " + data.whichPlayer;

  console.log("Game state reinitialized", data);

});

const htmlboard = document.getElementsByClassName("board")[0];

console.log("Script loaded");
htmlboard.addEventListener("click", function f(e) {

  console.log(e);
  
  if (winningHeader.innerHTML !== "") {

    restartHeader.innerHTML = "Click the Restart Button Below to Continue Playing!";

    return;

  }
  
  //e.target.innerHTML = "X";
  if (e.target.innerHTML === "") {
    let row = +e.target.className.split("")[0];
    let col = +e.target.className.split("")[1];
    console.log(data);
    if (data.getCount() % 2 === 0) {
      e.target.innerHTML = "X";
      data.makeMove(row, col);
    } else {
      e.target.innerHTML = "O";
      data.makeMove(row, col);
    }

    let winner = data.checkWinner();

    if (winner === "X") {

      winningHeader.innerHTML = "X Wins";

      turnHeader.innerHTML = "";

      console.log("X Wins");

      // Previous line of blocking new placements

      //data = undefined;

    }

    if (winner === "O") {

      winningHeader.innerHTML = "O Wins";

      turnHeader.innerHTML = "";

      console.log("O Wins");

      //data = undefined;

    }

    if (winner === null && data.getCount() === 9) {

      winningHeader.innerHTML = "Draw";

      turnHeader.innerHTML = "";

      console.log("Draw");
      
    }
   // console.log(count);

    count++;
  }

  let row = +e.target.className.split("")[0];
  let col = +e.target.className.split("")[1];
  //console.log("Current count: ", row === 0, col === 1);
});

// click to restart

// click to start

// between swap AI && a Live player
