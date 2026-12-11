/*
   
   1) BFS searches the earliest elements in order at the top rows, regardless of the new state that is

   pushed. DFS searches from the latest elements that are pushed onto the bottom rows.

   2) The visited Set contains snapshots of the board's state.
   
   The visited Set exists in order to prevent the game from accepting play scenarios that have

   already occured. This ensures that the correct amount of turns have been counted and

   that the games end at the proper time.

 */

//import { getNextState } from "../testingbfsdfs.js";

// BFS and DFS methods utilizing helper methods

import { bfs } from "../testingbfsdfs.js";
import { dfs } from "../testingbfsdfs.js";
//import { getNextPlayer } from "../testingbfsdfs.js";
//import { isGameOver } from "../testingbfsdfs.js";
//import { printBoard } from "../testingbfsdfs.js";

let count = 0;
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

let xWins = 0;

let oWins = 0;

let draws = 0;

let gameWon = false;

let winningHeader = document.getElementById("WinDecision");

let restartHeader = document.getElementById("RestartSuggestion");

// Four Functions where turnHeader belongs: Start, makeMove, htmlboard.addEventListener, and Restart

let turnHeader = document.getElementById("TurnState");

let startingWarningHeader = document.getElementById("StartReminder");

let undoWarningHeader = document.getElementById("UndoWarning");

let bfsHeader = document.getElementById("bfsMessage");

let dfsHeader = document.getElementById("dfsMessage");

let xWinsText = document.getElementById("xWins");

let oWinsText = document.getElementById("oWins");

let drawsText = document.getElementById("draws");

let winCell1 = null;

let winCell2 = null;

let winCell3 = null;

let gameCommenced = false;

const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

class GameState {
  constructor() {
    // First Move Starts at 0, Last Move ends when count is 9. The winner must be decided by then.
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];

    // Searchable version of the 2D board

    this.searchBoard = [];

    // Moves Stack to enable undo operation

    this.moves = [];

    this.pastBoards = [];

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
    this.moves = [];
    this.pastBoards = [];
    this.searchBoard = [];
  }
  makeMove(row, col) {

    // Bug fix: Element is assumed empty already. If not, assign empty value

    console.log("At make Move!");
    
    console.log("Element: " + this.board[row][col]);
    
    // if (this.board[row][col] !== "") {

    //   this.board[row][col] = "";

    // }
    if (this.board[row][col] === undefined || this.board[row][col] === "") {

      this.pastBoards.push(this.board);

      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";

      // Push latest move onto stack

      this.moves.push([row, col]);

      console.log("Successfully pushed!");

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

  toSearchBoard(board2D) {

    let copyBoard = [];

    let index = 0;

    for (let i = 0; i < 3; i += 1) {

      for (let j = 0; j < 3; j += 1) {

        if (board2D[i][j] === "") {

          copyBoard[index] = null;

        }

        else if (board2D[i][j] === "X") {

          copyBoard[index] = "x";

        }

        else if (board2D[i][j] === "O") {

          copyBoard[index] = "o";

        }

        index += 1;

      }

    }

    this.searchBoard = copyBoard;

  }

}

const startButton = document.getElementsByClassName("strbtn")[0];

const restartButton = document.getElementsByClassName("RestartBtn")[0];

const undoButton = document.getElementsByClassName("UndoBtn")[0];

const bfsButton = document.getElementsByClassName("BFS")[0];

const dfsButton = document.getElementsByClassName("DFS")[0];

const bfsClearButton = document.getElementsByClassName("bfsClear")[0];

const dfsClearButton = document.getElementsByClassName("dfsClear")[0];

const resetScoreButton = document.getElementsByClassName("resetScoreButton")[0];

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

  startingWarningHeader.innerHTML = "";

  e.stopPropagation();
  console.log("Start button clicked", e);

  data = startmyGame();

  data.toSearchBoard(data.board);

  turnHeader.innerHTML = "Turn: " + data.whichPlayer;

  console.log("Game state initialized", data);

  //
});

restartButton.addEventListener("click", function (e) {

  e.stopPropagation();

  undoWarningHeader.innerHTML = "";

  console.log("Restart button clicked", e);

  winningHeader.innerHTML = "";

  restartHeader.innerHTML = "";

  if (gameWon) {

    winCell1.style.backgroundColor = "#cf3737";

    winCell2.style.backgroundColor = "#cf3737";

    winCell3.style.backgroundColor = "#cf3737";

    gameWon = false;

  }

  //htmlboard.innerHTML = "";

  // Prompted Gemini to clear cell text data while preserving the 3 x 3 table structure

  const cells = document.querySelectorAll(".board tr td");

  cells.forEach(cell => {

    cell.textContent = "";

    cell.innerHTML = "";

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

  data.toSearchBoard(data.board);

  turnHeader.innerHTML = "Turn: " + data.whichPlayer;

  bfsHeader.innerHTML = "";

  dfsHeader.innerHTML = "";

  console.log("Game state reinitialized", data);

});

undoButton.addEventListener("click", function f(e) {

  e.stopPropagation();

  if (data.getCount() === 9 || gameWon) {

    console.log("Can't undo: Game Over");

    undoWarningHeader.innerHTML = "Can't Undo. Game Over!";

    return;

  }

  if (data.moves.length === 0) {

    console.log("Can't undo moves: Stack empty.");

    undoWarningHeader.innerHTML = "No Moves Left to Undo!";

    return;

  }

  let elementPosition = data.moves.pop();

// console.log("" + elementPosition[0] + elementPosition[1]);

  data.board = data.pastBoards.pop();

  data.board[elementPosition[0]][elementPosition[1]] = "";

  data.count -= 1;

  console.log(data.moves);

  console.log(data.count);

  let strVal = "" + elementPosition[0] + elementPosition[1];

  let cell = document.getElementsByClassName(strVal)[0];

  cell.textContent = "";

  cell.innerHTML = "";

  data.whichPlayer = data.whichPlayer === "X" ? "O" : "X";

  turnHeader.innerHTML = "Turn: " + data.whichPlayer;

  //console.log(e);

});

bfsButton.addEventListener("click", function f(e) {

  e.stopPropagation();

  bfsHeader.innerHTML = "BFS Test Shown in Console!";

  let numOfVisits = bfs(data.searchBoard);

  console.log(numOfVisits);

});

dfsButton.addEventListener("click", function f(e) {

  e.stopPropagation();

  dfsHeader.innerHTML = "DFS Test Shown in Console!";

  let numOfVisits = dfs(data.searchBoard);

  console.log(numOfVisits);

});

bfsClearButton.addEventListener("click", function f(e) {

  e.stopPropagation();

  bfsHeader.innerHTML = "";

});

dfsClearButton.addEventListener("click", function f(e) {

  e.stopPropagation();

  dfsHeader.innerHTML = "";

});

resetScoreButton.addEventListener("click", function f(e) {

  xWins = 0;

  oWins = 0;

  draws = 0;

  xWinsText.innerHTML = "X Wins: " + xWins;

  oWinsText.innerHTML = "O Wins: " + oWins;

  drawsText.innerHTML = "Draws: " + draws;

});

const htmlboard = document.getElementsByClassName("board")[0];

console.log("Script loaded");
htmlboard.addEventListener("click", function f(e) {

  if (!gameCommenced) {

    console.log("Game has not started yet!");

    startingWarningHeader.innerHTML = "Press the Start Button to Begin Game!";
    
    return;

  }

  console.log(e);

  undoWarningHeader.innerHTML = "";
  
  if (winningHeader.innerHTML !== "") {

    restartHeader.innerHTML = "Click the Restart Button Below to Continue Playing!";

    return;

  }
  
  //e.target.innerHTML = "X";
  if (e.target.innerHTML === "") {

    console.log("Here!")

    let row = +e.target.className.split("")[0];
    let col = +e.target.className.split("")[1];
    console.log(data);
    if (data.getCurrentPlayer() === "X") {
      //e.target.textContent = "X";
      
      console.log("Success Condition");

      e.target.innerHTML = "X";
      data.makeMove(row, col);
    } else {
      //e.target.textContent = "O"
      e.target.innerHTML = "O";
      data.makeMove(row, col);
    }

    console.log(data.moves);

    let winner = data.checkWinner();

    // let element = document.getElementsByClassName('00')[0];

    // console.log(element.textContent);

    // let winCell4 = document.getElementsByClassName('00')[0];

    // winCell4.style.backgroundColor = "yellow";

    if (winner === "X") {

      gameWon = true;

      winningHeader.innerHTML = "X Wins";

      turnHeader.innerHTML = "";

      xWins += 1;

      xWinsText.innerHTML = "X Wins: " + xWins; 

      console.log("X Wins");

      data.toSearchBoard(data.board);

      // Loop through win conditions index but also use i and j indexes to track specific cells

      let index = 0;

      for (let i = 0; i < wins.length; i += 1) {

        let cell1 = data.searchBoard[wins[i][0]];

        let cell2 = data.searchBoard[wins[i][1]];

        let cell3 = data.searchBoard[wins[i][2]];

        if (cell1 === "x" && cell2 === "x" && cell3 === "x") {

          for (let j = 0; j < 3; j += 1) {

            for (let k = 0; k < 3; k += 1) {

              if (index == wins[i][0]) {

                let strVal = "" + j + k;

                winCell1 = document.getElementsByClassName(strVal)[0];

              }

              if (index == wins[i][1]) {

                let strVal = "" + j + k;

                winCell2 = document.getElementsByClassName(strVal)[0];

              }

              if (index == wins[i][2]) {

                let strVal = "" + j + k;

                winCell3 = document.getElementsByClassName(strVal)[0];

              }

              index += 1;

            }

          }

          break;

        }

      }

      // Prompted Gemini to help with editing background color

      winCell1.style.backgroundColor = "yellow";
      
      winCell2.style.backgroundColor = "yellow";

      winCell3.style.backgroundColor = "yellow";

      // Previous line of blocking new placements

      //data = undefined;

    }

    if (winner === "O") {

      gameWon = true;

      winningHeader.innerHTML = "O Wins";

      turnHeader.innerHTML = "";

      oWins += 1;

      oWinsText.innerHTML = "O Wins: " + oWins; 

      console.log("O Wins");

      data.toSearchBoard(data.board);

      // Loop through win conditions index but also use i and j indexes to track specific cells

      let index = 0;

      for (let i = 0; i < wins.length; i += 1) {

        let cell1 = data.searchBoard[wins[i][0]];

        let cell2 = data.searchBoard[wins[i][1]];

        let cell3 = data.searchBoard[wins[i][2]];

        if (cell1 === "o" && cell2 === "o" && cell3 === "o") {

          for (let j = 0; j < 3; j += 1) {

            for (let k = 0; k < 3; k += 1) {

              if (index == wins[i][0]) {

                let strVal = "" + j + k;

                winCell1 = document.getElementsByClassName(strVal)[0];

              }

              if (index == wins[i][1]) {

                let strVal = "" + j + k;

                winCell2 = document.getElementsByClassName(strVal)[0];

              }

              if (index == wins[i][2]) {

                let strVal = "" + j + k;

                winCell3 = document.getElementsByClassName(strVal)[0];

              }

              index += 1;

            }

          }

          break;

        }

      }

      // Prompted Gemini to help with editing background color

      winCell1.style.backgroundColor = "yellow";
      
      winCell2.style.backgroundColor = "yellow";

      winCell3.style.backgroundColor = "yellow";


      //data = undefined;

    }

    if (winner === null && data.getCount() === 9) {

      winningHeader.innerHTML = "Draw";

      turnHeader.innerHTML = "";

      draws += 1;

      drawsText.innerHTML = "Draws: " + draws; 

      console.log("Draw");
      
    }
   // console.log(count);

    data.toSearchBoard(data.board);

    count++;
  }

  let row = +e.target.className.split("")[0];
  let col = +e.target.className.split("")[1];
  //console.log("Current count: ", row === 0, col === 1);
});

// click to restart

// click to start

// between swap AI && a Live player
