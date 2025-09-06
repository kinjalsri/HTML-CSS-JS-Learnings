const choices = ['rock', 'paper', 'scissors'];
const playerDisplay = document.getElementById('playerChoice');
const computerDisplay = document.getElementById('computerChoice');
const resultDisplay = document.getElementById('resultDisplay');

function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = '';

    if (playerChoice === computerChoice) {
        result = "It's a Tie!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win!";
    } else {
        result = "You lose!";
    }

    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;

    
    resultDisplay.classList.remove("greenText", "redText", "yellowText");

    
    switch (result) {
        case "You win!":
            resultDisplay.classList.add("greenText");
            break;
        case "You lose!":
            resultDisplay.classList.add("redText");
            break;
        case "It's a Tie!":
            resultDisplay.classList.add("yellowText");
            break;
    }
}
