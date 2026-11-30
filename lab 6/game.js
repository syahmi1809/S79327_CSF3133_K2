// Variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start Game
function startGame() {

    let name = document.getElementById("playerName").value;

    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    document.getElementById("startTime").innerHTML =
        "Started on: " + new Date();
}

// Computer Choice
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Play Round
function playRound(playerChoice) {

    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let roundResult;

    // Determine Winner
    if (playerChoice === computerChoice) {

        roundResult = "Draw";
        draws++;

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {

        roundResult = "Win";
        wins++;

    } else {

        roundResult = "Lose";
        losses++;
    }

    // Change Images
    document.getElementById("playerImg").src =
        playerChoice + ".png";

    document.getElementById("computerImg").src =
        computerChoice + ".png";

    // Display Result
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        "You chose " + playerChoice +
        ". Computer chose " + computerChoice +
        ". Result: " + roundResult;

    // Change Result Colour
    if (roundResult === "Win") {
        resultElement.style.color = "green";
    } else if (roundResult === "Lose") {
        resultElement.style.color = "red";
    } else {
        resultElement.style.color = "grey";
    }

    // Store Result
    results.push(roundResult);

    // Add History
    let roundNumber = results.length;

    document.getElementById("historyBody").innerHTML +=
        "<tr><td>" + roundNumber +
        "</td><td>" + playerChoice +
        "</td><td>" + computerChoice +
        "</td><td>" + roundResult +
        "</td></tr>";

    // Update Score
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;
}

// Show Summary
function showSummary() {

    let totalRounds = results.length;
    let winCount = 0;

    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            winCount++;
        }
    }

    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round(
            (winCount / totalRounds) * 100
        );
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";
}

// Reset Game
function resetGame() {

    wins = 0;
    losses = 0;
    draws = 0;
    results = [];
    gameStarted = false;

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";

    document.getElementById("playerName").value = "";
}