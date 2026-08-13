const intro = document.getElementById("intro");
const balloonScreen = document.getElementById("balloonScreen");
const cakeScreen = document.getElementById("cakeScreen");
const messageScreen = document.getElementById("messageScreen");

const startBtn = document.getElementById("startBtn");
const wishBtn = document.getElementById("wishBtn");
const balloons = document.getElementById("balloons");
const confetti = document.getElementById("confetti");

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}

// প্রথমে বেলুন 🎈
function createBalloons() {
    for (let i = 0; i < 18; i++) {
        setTimeout(() => {
            const balloon = document.createElement("div");

            balloon.className = "balloon";
            balloon.textContent = Math.random() > 0.5 ? "🎈" : "🎈";

            balloon.style.left = Math.random() * 95 + "vw";
            balloon.style.animationDuration =
                (5 + Math.random() * 4) + "s";

            balloons.appendChild(balloon);

            setTimeout(() => {
                balloon.remove();
            }, 9000);

        }, i * 180);
    }
}

// Surprise শুরু
startBtn.addEventListener("click", () => {

    showScreen(balloonScreen);

    createBalloons();

    // কিছুক্ষণ পর কেক 🎂
    setTimeout(() => {
        showScreen(cakeScreen);
    }, 5000);
});

// Wish button
wishBtn.addEventListener("click", () => {

    showScreen(messageScreen);

    createConfetti();

    // আরও কিছু বেলুন
    createBalloons();
});

// Confetti 🎉
function createConfetti() {

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.background =
            ["#ff4fa3", "#ffd166", "#06d6a0", "#8ecae6", "#c77dff"]
            [Math.floor(Math.random() * 5)];

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        confetti.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);
    }
              }
