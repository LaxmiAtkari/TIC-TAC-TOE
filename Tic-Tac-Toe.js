let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn = true; // O starts

let playerO = "Player O";
let playerX = "Player X";

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [2, 4, 6],
    [6, 7, 8]
];

// Get player names if inputs exist
window.onload = () => {
    let p1 = document.querySelector("#player1");
    let p2 = document.querySelector("#player2");

    if (p1) {
        p1.addEventListener("change", () => {
            playerO = p1.value || "Player O";
        });
    }

    if (p2) {
        p2.addEventListener("change", () => {
            playerX = p2.value || "Player X";
        });
    }
};

// Reset Game
const resetGame = () => {
    turn = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Box click
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turn) {
            box.innerText = "O";
            turn = false;
        } else {
            box.innerText = "X";
            turn = true;
        }

        box.disabled = true;

        checkWinner();
    });
});

// Disable all boxes
const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

// Enable all boxes
const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};

// Show winner
const showWinner = (winner) => {

    let winnerName;

    if (winner === "O") {
        winnerName = playerO;
    } else {
        winnerName = playerX;
    }

    msg.innerText = "🏆 Congratulations " + winnerName + "!";
    msgContainer.classList.remove("hide");

    disableBoxes();
};

// Check winner
const checkWinner = () => {

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos2Val !== "" &&
            pos3Val !== ""
        ) {

            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {

                showWinner(pos1Val);
                return;
            }
        }
    }
};

// Buttons
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);