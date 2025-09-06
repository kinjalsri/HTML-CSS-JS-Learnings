const textbox = document.getElementById('tempInput');
const fahrenheitBtn = document.getElementById('fahrenheitBtn');  // fixed
const celsiusBtn = document.getElementById('celciusBtn');        // fixed
const result = document.getElementById('resultLabel');
let temp;

function convert() {
   if(fahrenheitBtn.checked) {   // fixed
        temp = (Number(textbox.value) - 32) * 5/9;
        result.textContent = temp.toFixed(1) + " °C";
   }
   else if(celsiusBtn.checked) { // fixed
        temp = (Number(textbox.value) * 9/5) + 32;
        result.textContent = temp.toFixed(1) + " °F";
   }
   else {
      result.textContent = "Select a Unit";
   }
}
