const slides= document.querySelectorAll('.slide');
let currentSlide = 0;
let intervalId= null; 

document.addEventListener("DOMContentLoaded" ,initializeSlider);

function initializeSlider() 
{

   if(slides.length > 0) {
    slides[currentSlide].classList.add('displaySlide');
    intervalId = setInterval(nextSlide, 5000); // Change slide every 3 seconds
   }

}

function showSlide(index){

    slides.forEach((slide, i) => {
        slide.classList.toggle('displaySlide', i === index);
    });


}

function prevSlide(){
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);    

}

function nextSlide(){ 
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
 }  
