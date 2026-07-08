// Typing effect for greeting
const greetingText =
  "Ini adalah halaman kecil yang aku buat khusus untuk kamu.";
const greetingElement = document.querySelector(".greeting");
let charIndex = 0;

function typeGreeting() {
  if (charIndex < greetingText.length) {
    greetingElement.textContent += greetingText.charAt(charIndex);
    charIndex++;
    setTimeout(typeGreeting, 100);
  }
}

document.body.addEventListener(
  "click",
  () => {
    const music = document.getElementById("player");
    music.play();
  },
  { once: true },
);

// Create floating elements
const floatingElements = ["💙", "🩵", "🐈", "🐱", "🐾"];
function createFloating() {
  const element = document.createElement("div");
  element.className = "floating";
  element.textContent =
    floatingElements[Math.floor(Math.random() * floatingElements.length)];
  element.style.left = Math.random() * 100 + "vw";
  element.style.top = Math.random() * 100 + "vh";
  element.style.fontSize = Math.random() * 20 + 20 + "px";
  document.body.appendChild(element);

  gsap.to(element, {
    y: -500,
    x: Math.random() * 100 - 50,
    rotation: Math.random() * 360,
    duration: Math.random() * 5 + 5,
    opacity: 1,
    ease: "none",
    onComplete: () => element.remove(),
  });
}

// Initialize animations
window.addEventListener("load", () => {
  // Title animation
  gsap.to("h1", {
    opacity: 1,
    duration: 1,
    y: 20,
    ease: "bounce.out",
  });

  // Button animation
  gsap.to(".cta-button", {
    opacity: 1,
    duration: 1,
    y: -20,
    ease: "back.out",
  });

  // Start typing effect
  typeGreeting();

  // Create floating elements periodically
  setInterval(createFloating, 1000);
});

// Hover effects
document.querySelectorAll(".cta-button").forEach((button) => {
  button.addEventListener("mouseenter", () => {
    gsap.to(button, {
      scale: 1.1,
      duration: 0.3,
    });
  });

  button.addEventListener("mouseleave", () => {
    gsap.to(button, {
      scale: 1,
      duration: 0.3,
    });
  });

  // Smooth page transition on click
  button.addEventListener("click", () => {
    gsap.to("body", {
      opacity: 0,
      duration: 1,
      onComplete: () => {
        window.location.href = "game.html"; // Replace with the actual URL of the next page
      },
    });
  });
});

const shootBtn = document.getElementById("shootBtn");
const scoreText = document.getElementById("score");

const arena = document.querySelector(".arena");
const loveArea = document.querySelector(".love-area");

const player = document.querySelector(".player img");
const target = document.querySelector(".target img");

let score = 0;
const maxScore = 10;

shootBtn.addEventListener("click", shootLove);

function shootLove() {
  if (score >= maxScore) return;

  const heart = document.createElement("div");

  heart.className = "heart";

  heart.innerHTML = "💙";

  loveArea.appendChild(heart);

  const playerRect = player.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const areaRect = loveArea.getBoundingClientRect();

  //   const startX = playerRect.right - areaRect.left;
  //   const startY = playerRect.top - areaRect.top + playerRect.height / 2;

  //   const endX = targetRect.left - areaRect.left;
  //   const endY = targetRect.top - areaRect.top + targetRect.height / 2;

  const startX = playerRect.right - areaRect.left;
  const startY = playerRect.top - areaRect.top;

  const endX = targetRect.left - areaRect.left;
  const endY = targetRect.top - areaRect.top;

  gsap.set(heart, {
    x: startX,
    y: startY,
  });

  gsap.to(heart, {
    x: endX,
    y: endY,
    duration: 0.8,
    ease: "power2.out",

    onComplete() {
      heart.remove();

      score++;

      scoreText.textContent = score;

      target.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.12)" },
          { transform: "scale(1)" },
        ],
        {
          duration: 250,
        },
      );

      if (score == maxScore) {
        shootBtn.style.display = "none";

        const nextBtn = document.createElement("a");

        nextBtn.href = "notes.html"; // ganti ke halaman tujuan

        nextBtn.className = "next-btn";

        nextBtn.textContent = "Lanjut →";

        document.querySelector(".container").appendChild(nextBtn);

        gsap.from(nextBtn, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        });
      }
    },
  });
}
