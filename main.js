// header scrolling start
const headerE1 = document.querySelector('.header');  
window.addEventListener('scroll',() => {
    if(window.scrollY>50){
        headerE1.classList.add('header-scrolled');
    }
    else if (window.scrollY <= 50){
        headerE1.classList.remove('header-scrolled');

    }
});
// header scrolling end
// testmonials starts
let currentIndex = 0;
const slides = document.querySelectorAll(".SLIDE");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");  
const nextBtn = document.querySelector(".next");  

function showSlide(index){
    slides.forEach((slide,i)=>{
        slide.classList.remove("active");
        dots[i].classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

function nextSlide(){
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide(){
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

function currentSlide(index){
    currentIndex = index;
    showSlide(currentIndex);
}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);  

dots.forEach((dot,index) =>{
    dot.addEventListener("click", () => currentSlide(index));
});

setInterval(nextSlide, 5000); 
// testmonials ends
// menu bar starts
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.links');

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});
// menu bar ends