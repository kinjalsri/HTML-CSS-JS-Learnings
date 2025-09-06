const box = document.getElementById("myBox");

box.addEventListener("click", event => {
    event.target.style.backgroundColor = "lightblue";
    console.log("Mouse button pressed down");
    event.target.textContent = "oh no 😟";
    console.log(event);
});

box.addEventListener("mouseover", event => {
    event.target.style.backgroundColor = "lightgreen";
    console.log("Mouse entered the box");
    event.target.textContent = "Think again 😟";       
    console.log(event);
}); 

box.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "lightcoral";
    console.log("Mouse left the box");
    event.target.textContent = "Goodbye 😟";       
    console.log(event);
});
// if i wanted to use a button instead of the box
// mybutton.addEventListener("click", event => {
//     box.style.backgroundColor = "lightblue";
//     console.log("Mouse button pressed down");
//     myBox.textContent = "oh no 😟";
//     console.log(event);
// });  