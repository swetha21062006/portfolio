/* TYPING ANIMATION */

const text = ["Software Developer", "Full Stack Developer", "AI Enthusiast"];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === text.length) {
    count = 0;
  }

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;

    setTimeout(type, 1000);
  } else {
    setTimeout(type, 100);
  }
})();

/* PARTICLES */

particlesJS("particles-js", {
  particles: {
    number: { value: 80 },

    color: { value: "#c084fc" },

    shape: { type: "circle" },

    opacity: { value: 0.5 },

    size: { value: 3 },

    move: { speed: 2 },
  },
});

/* CUSTOM CURSOR */

const cursor = document.querySelector(".cursor");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  ring.style.left = ringX + "px";
  ring.style.top = ringY + "px";

  requestAnimationFrame(animateRing);
}

animateRing();

/* HOVER EFFECT */

const hoverElements = document.querySelectorAll("a,.project-card,.skill-card");

hoverElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    ring.style.transform = "translate(-50%,-50%) scale(1.6)";
    ring.style.borderColor = "#c084fc";
  });

  el.addEventListener("mouseleave", () => {
    ring.style.transform = "translate(-50%,-50%) scale(1)";
    ring.style.borderColor = "silver";
  });
});
