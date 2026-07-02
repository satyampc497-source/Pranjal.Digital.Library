// Navbar shadow on scroll
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#020617";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "#0f172a";
        header.style.boxShadow = "none";
    }
});

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Contact Form
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const mobile = form.querySelectorAll('input[type="text"]')[1].value;
    const message = form.querySelector("textarea").value;

    if (name === "" || email === "" || mobile === "" || message === "") {
        alert("Please fill all the fields.");
        return;
    }

    alert("Thank you, " + name + "! Your message has been sent.");

    form.reset();
});

// Card animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";

    observer.observe(card);
});

// Hero text animation
const heroTitle = document.querySelector(".hero h1");
const heroText = document.querySelector(".hero p");
const heroBtn = document.querySelector(".btn");

window.onload = () => {

    heroTitle.style.opacity = "1";
    heroTitle.style.transform = "translateY(0)";

    heroText.style.opacity = "1";
    heroText.style.transform = "translateY(0)";

    heroBtn.style.opacity = "1";
    heroBtn.style.transform = "translateY(0)";
};

[heroTitle, heroText, heroBtn].forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "0.8s";
});

// Admission Form

const admissionForm = document.getElementById("admissionForm");

admissionForm.addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let mobile=document.getElementById("mobile").value;
let email=document.getElementById("email").value;

if(name==="" || mobile==="" || email===""){

alert("Please fill all required fields.");

return;

}

alert("Admission Form Submitted Successfully!");

admissionForm.reset();

});

// Counter Animation

const counters = document.querySelectorAll(".count");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.getAttribute("data-target");

            let count = 0;
            const increment = Math.ceil(target / 100);

            const updateCounter = () => {
                if (count < target) {
                    count += increment;

                    if (count > target) {
                        count = target;
                    }

                    counter.innerText = count;

                    setTimeout(updateCounter, 20);
                }
            };

            updateCounter();

            counterObserver.unobserve(counter);
        }

    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ================= DARK MODE =================

const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀";

}else{

themeBtn.innerHTML="🌙";

}

};


// ================= SCROLL TOP =================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ================= Slider =================

let slideIndex = 0;

showSlides();

function showSlides(){

let slides=document.getElementsByClassName("slides");

for(let i=0;i<slides.length;i++){

slides[i].style.display="none";

}

slideIndex++;

if(slideIndex>slides.length){

slideIndex=1;

}

slides[slideIndex-1].style.display="block";

setTimeout(showSlides,3000);

}

// ================= TESTIMONIAL SLIDER =================

let tIndex = 0;

const testimonials = document.querySelectorAll(".testimonial-item");

function showTestimonial(){

testimonials.forEach(item=>item.classList.remove("active"));

tIndex++;

if(tIndex>testimonials.length){

tIndex=1;

}

testimonials[tIndex-1].classList.add("active");

setTimeout(showTestimonial,4000);

}

showTestimonial();


// ================= FAQ =================

const faqBtns=document.querySelectorAll(".faq-btn");

faqBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

const content=btn.nextElementSibling;

content.style.display=

content.style.display==="block"

?

"none"

:

"block";

});

});

// ================= Loader =================

window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});


// ================= Mobile Menu =================

const menu=document.getElementById("menuToggle");

const navLinks=document.querySelector("nav ul");

menu.onclick=function(){

navLinks.classList.toggle("active");

};


// ================= Newsletter =================

const newsletter=document.querySelector(".newsletter-form");

newsletter.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank You For Subscribing!");

newsletter.reset();

});