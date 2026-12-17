let randomNumber;
let attempts = 0;
let gameOver = false;

// Generate a random number
function startGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameOver = false;

    document.getElementById("attemptCount").innerText = attempts;
    document.getElementById("message").innerText = "Start guessing!";

    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;
    document.getElementById("guessBtn").disabled = false;
}

// Check user's guess
function checkGuess() {

    if (gameOver) return;

    let num = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");

    if (document.getElementById("guessInput").value === "" || !Number.isInteger(num) || num < 1 || num > 100) {
        message.innerText = "Enter a number between 1 and 100!";
        return;
    }

    attempts++;

    document.getElementById("attemptCount").innerText = attempts;

    if (num > randomNumber) {
        message.innerText = "Too High! Try Again.";
    }

    else if (num < randomNumber) {
        message.innerText = "Too Low! Try Again.";
    }

    else {
        message.innerText = "Congratulations! You Won!";
        gameOver = true;

        document.getElementById("guessInput").disabled = true;
        document.getElementById("guessBtn").disabled = true;
    }

    document.getElementById("guessInput").value = "";
}

// Restart the game
function resetGame() {
    startGame();
}

// Start game when page loads
startGame();
