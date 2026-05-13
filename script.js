// ==========================
// MUSIC
// ==========================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

  if(isPlaying){

    music.pause();

    musicBtn.innerHTML = "♫";

    musicBtn.style.transform = "scale(1)";

  } else {

    music.play();

    musicBtn.innerHTML = "❚❚";

    musicBtn.style.transform = "scale(1.08)";

  }

  isPlaying = !isPlaying;

});

// ==========================
// COUNTDOWN
// ==========================

const weddingDate = new Date("June 20, 2026 15:00:00").getTime();

function updateCountdown(){

  const now = new Date().getTime();

  const distance = weddingDate - now;

  // TIME CALCULATIONS
  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  // UPDATE UI
  document.getElementById("days").innerHTML =
  days < 10 ? "0" + days : days;

  document.getElementById("hours").innerHTML =
  hours < 10 ? "0" + hours : hours;

  document.getElementById("minutes").innerHTML =
  minutes < 10 ? "0" + minutes : minutes;

  // EVENT PASSED
  if(distance < 0){

    clearInterval(countdownInterval);

    document.querySelector(".countdown").innerHTML = `
      <div style="
        width:100%;
        height:auto;
        border-radius:20px;
        padding:20px;
        background:white;
      ">
        <span style="
          font-size:32px;
          color:#6d7fb7;
        ">
          Today Is The Day ✨
        </span>
      </div>
    `;

  }

}

updateCountdown();

const countdownInterval =
setInterval(updateCountdown, 1000);

// ==========================
// RSVP
// ==========================

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const button = rsvpForm.querySelector("button");

  button.innerHTML = "Sent Successfully ✓";

  button.style.background = "#91a3d7";

  button.style.transform = "scale(1.03)";

  setTimeout(() => {

    button.innerHTML = "Send";

    button.style.background = "#6d7fb7";

    button.style.transform = "scale(1)";

    rsvpForm.reset();

  }, 3000);

});

// ==========================
// SCROLL ANIMATION
// ==========================

const cards = document.querySelectorAll(".invitation-card");

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";

      entry.target.style.transform =
      "translateY(0px)";

    }

  });

},{
  threshold:0.15
});

cards.forEach((card, index) => {

  card.style.opacity = "0";

  card.style.transform =
  "translateY(80px)";

  card.style.transition =
  `1s ease ${index * 0.2}s`;

  observer.observe(card);

});

// ==========================
// FLOATING MUSIC BUTTON
// ==========================

window.addEventListener("scroll", () => {

  const scrollY = window.scrollY;

  musicBtn.style.translate =
  `0 ${Math.sin(scrollY * 0.02) * 3}px`;

});

// ==========================
// PARALLAX EFFECT
// ==========================

const photos = document.querySelectorAll(
  ".couple-photo img, .footer-card img"
);

window.addEventListener("mousemove", (e) => {

  const x = (window.innerWidth / 2 - e.clientX) / 90;
  const y = (window.innerHeight / 2 - e.clientY) / 90;

  photos.forEach((photo) => {

    photo.style.transform =
    `translate(${x}px, ${y}px) scale(1.02)`;

  });

});

// ==========================
// AUTO FADE TITLE
// ==========================

window.addEventListener("load", () => {

  const title = document.querySelector(".hero-top");

  title.style.opacity = "0";
  title.style.transform = "translateY(40px)";

  setTimeout(() => {

    title.style.transition = "1.2s ease";

    title.style.opacity = "1";

    title.style.transform = "translateY(0px)";

  }, 200);

});