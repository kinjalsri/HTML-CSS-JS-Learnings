//checked property of js that is used to check whether a checkbox or radio button is selected or not.

const Mycheckbox= document.getElementById("Mycheckbox");
const visaBtn= document.getElementById("visaBtn");
const masterBtn= document.getElementById("masterBtn");
const rupayBtn= document.getElementById("rupayBtn");
const submitbtn= document.getElementById("Submitbtn");

const subResult= document.getElementById("subResult");
const paymentResult= document.getElementById("paymentResult");

submitbtn.onclick= function(){
    if(Mycheckbox.checked){
        subResult.textContent="You have accepted the terms and conditions";
    }
    else{
        subResult.textContent="You have not accepted the terms and conditions";
    }

    if(visaBtn.checked)
        {
        paymentResult.textContent="You have selected Visa Card";
    }
    else if(masterBtn.checked){
        paymentResult.textContent="You have selected Master Card";
    }
    else if(rupayBtn.checked){
        paymentResult.textContent="You have selected Rupay Card";
    }
    else{
        paymentResult.textContent="Please select a payment method";
    }
}