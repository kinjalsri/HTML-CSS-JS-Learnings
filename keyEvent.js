const box = document.getElementById("myBox");
const moveAmt = 100;
let x=0;
let y=0;

 document.addEventListener("keydown", event => {
    //console.log( `The keydown is : ${event.key}`);
    box.textContent = "😀";
    box.style.backgroundColor = "coral";
});

document.addEventListener("keyup", event => {
    //console.log( `The keyup is : ${event.key}`);
    box.textContent = "😜";
    box.style.backgroundColor = "lightblue";
   
});


document.addEventListener("keydown",event => {  
    if(event.key .startsWith("Arrow"))
    {
        event.preventDefault();
        switch(event.key)
        {
            case "ArrowUp":
                y -= moveAmt;
                break;
            case "ArrowDown":
                y += moveAmt;
                break;
            case "ArrowLeft":
                x -= moveAmt;
                break;
            case "ArrowRight":
                x += moveAmt;
                break;  
        }

        box.style.top= `${y}px`;
        box.style.left= `${x}px`;
    }
});