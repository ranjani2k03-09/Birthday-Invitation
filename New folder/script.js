// ==================================
// 1. BIRTHDAY COUNTDOWN
// ==================================

const partyDate = new Date("2027-01-10T18:30:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = partyDate - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownMessage").textContent =
            "The celebration day has arrived!";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==================================
// 2. OPEN INVITATION
// ==================================

document.getElementById("openBtn").addEventListener("click", () => {

    document.getElementById("invitation").scrollIntoView({
        behavior: "smooth"
    });

    createConfetti();

});


// ==================================
// 3. BACKGROUND MUSIC
// ==================================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", async () => {

    if (!isPlaying) {

        try {

            await music.play();

            isPlaying = true;
            musicBtn.textContent = "♫ Music ON";

        } catch (error) {

            alert("Please add birthday-music.mp3 inside the audio folder.");

        }

    } else {

        music.pause();

        isPlaying = false;
        musicBtn.textContent = "♫ Music OFF";

    }

});


// ==================================
// 4. RSVP YES BUTTON
// ==================================

document.getElementById("yesBtn").addEventListener("click", () => {

    document.getElementById("rsvpMessage").textContent =
        "Wonderful! We look forward to celebrating with you! ♡";

    createConfetti();

});


// ==================================
// 5. RSVP NO BUTTON
// ==================================

document.getElementById("noBtn").addEventListener("click", () => {

    document.getElementById("rsvpMessage").textContent =
        "We'll miss you! Thank you for letting us know. ♡";

});


// ==================================
// 6. BACK TO TOP
// ==================================

document.getElementById("topBtn").addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==================================
// 7. GOLDEN CONFETTI
// ==================================

function createConfetti() {

    const symbols = ["✦", "✧", "★", "❋", "•"];

    for (let i = 0; i < 70; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = Math.random() * 100 + "vh";

        particle.style.fontSize =
            (10 + Math.random() * 20) + "px";

        particle.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.getElementById("particles").appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 5000);

    }

}


// ==================================
// 8. AUTOMATIC GOLDEN PARTICLES
// ==================================

setInterval(() => {

    const particle = document.createElement("span");

    particle.className = "particle";
    particle.textContent = "✦";

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    document.getElementById("particles").appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 4000);

}, 900);