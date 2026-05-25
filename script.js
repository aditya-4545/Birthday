// LOADER

window.addEventListener("load", () => {

  document.querySelector(".loader").style.display = "none";

});

// POPUP

const popup = document.getElementById("popup");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.addEventListener("click", () => {
  popup.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  popup.classList.remove("active");
});

window.addEventListener("click", (e) => {

  if(e.target === popup){
    popup.classList.remove("active");
  }

});

// FLOATING BALLOONS

const balloons = document.querySelector(".balloons");

function createBalloon(){

  const balloon = document.createElement("div");

  balloon.classList.add("balloon");

  const colors = ["🎈","💖","🎂","✨","💕"];

  balloon.innerHTML =
  colors[Math.floor(Math.random() * colors.length)];

  balloon.style.left = Math.random() * 100 + "vw";

  balloon.style.fontSize =
  Math.random() * 30 + 20 + "px";

  balloon.style.animationDuration =
  Math.random() * 5 + 5 + "s";

  balloons.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  },10000);

}

setInterval(createBalloon,300);

// SCROLL ANIMATION

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach((card) => {

    const top = card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }

  });

});

cards.forEach((card) => {

  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.6s";

});

const slides =
document.getElementById("slides");

let slideIndex = 0;

setInterval(()=>{

  slideIndex++;

  if(slideIndex > 2){
    slideIndex = 0;
  }

  slides.style.transform =
  `translateX(-${slideIndex * 100}%)`;

},3000);