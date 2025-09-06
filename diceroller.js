function rollDice() {
    const NumofDice = document.getElementById("diceSides").value;
    const diceResults = document.getElementById("diceResults");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];

    for (let i = 0; i < NumofDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        images.push(`<img src="dice_images/${roll}.png" alt="Dice showing ${roll}">`);
    }

    diceResults.textContent = "You rolled: " + values.join(", ");
    diceImages.innerHTML = images.join(""); 
}
