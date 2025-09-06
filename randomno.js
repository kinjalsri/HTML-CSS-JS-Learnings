const mybtn = document.getElementById("randomBtn");
const randomLabel = document.getElementById("randomLabel");
const min =1; 
const max =6; 

mybtn.onclick = function(){
    let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    randomLabel.textContent = randomNum;
}