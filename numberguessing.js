const minNo = 1; 
const maxNo = 100;

const answer = Math.floor(Math.random() * (maxNo - minNo + 1)) + minNo;

let guess; 
let attempts = 0; 
let running = true;

while(running){
    guess = window.prompt(`Enter a number`);
    guess= Number(guess);
    attempts++; 
    if(guess === null){
        running = false; 
        alert("Game cancelled");
    } else if(isNaN(guess)){
        alert("Please enter a valid number");
    } else if(guess < minNo || guess > maxNo){
        alert(`Please enter a number between ${minNo} and ${maxNo}`);
    } else if(guess < answer){
        alert("Too low! Try again.");
    } else if(guess > answer){
        alert("Too high! Try again.");
    } else {
        alert(`Congratulations! You guessed the number ${answer} in ${attempts} attempts.`);
        running = false; 
    }
}