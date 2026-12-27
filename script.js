
// =====================================
// GOLDEN FLOATING PARTICLES
// =====================================

const particleCanvas = document.getElementById("particles");
const pctx = particleCanvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticles() {

    particles = [];

    for (let i = 0; i < 75; i++) {

        particles.push({
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.5 + 0.15,
            opacity: Math.random() * 0.7 + 0.2
        });

    }

}

createParticles();

function animateParticles() {

    pctx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particles.forEach(p => {

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = particleCanvas.height;
            p.x = Math.random() * particleCanvas.width;
        }

        pctx.beginPath();

        pctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        pctx.fillStyle = `rgba(230,194,112,${p.opacity})`;
        pctx.shadowBlur = 12;
        pctx.shadowColor = "#e6c270";

        pctx.fill();

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();


// =====================================
// SCROLL REVEAL
// =====================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
});


// =====================================
// LITTLE BOY VOICE WISH
// =====================================

function playKidWish() {

    const button = document.getElementById("wishButton");
    const bubble = document.getElementById("speechBubble");

    const message =
        "Hello Mama! Happy Birthday! " +
        "May God bless you with lots of happiness, " +
        "good health and success. " +
        "Have a wonderful birthday. We love you!";

    if (!("speechSynthesis" in window)) {

        alert("Your browser does not support voice playback.");

        return;

    }

    speechSynthesis.cancel();

    bubble.innerHTML =
        "Happy Birthday Mama! ❤️<br>God bless you!";

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-IN";
    speech.rate = 0.85;
    speech.pitch = 1.35;
    speech.volume = 1;

    button.textContent = "🔊 SPEAKING...";

    speech.onend = () => {
        button.textContent = "🔊 LISTEN AGAIN";
    };

    speech.onerror = () => {
        button.textContent = "🔊 LISTEN TO MY WISH";
    };

    speechSynthesis.speak(speech);

}


// =====================================
// FIREWORKS AND CONFETTI
// =====================================

const fireCanvas = document.getElementById("fireworks");
const fctx = fireCanvas.getContext("2d");

let fireworks = [];
let confetti = [];

function resizeFireworks() {

    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeFireworks);
resizeFireworks();

function createFirework(x, y) {

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        fireworks.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 100,

            color: Math.random() > 0.5
                ? "#f5d47f"
                : "#e9a9c0"

        });

    }

}

function createConfetti() {

    for (let i = 0; i < 180; i++) {

        confetti.push({

            x: Math.random() * fireCanvas.width,
            y: -Math.random() * fireCanvas.height,

            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 4 + 2,

            size: Math.random() * 6 + 3,
            rotation: Math.random() * 360,

            color: [
                "#e8c36e",
                "#f5e4b5",
                "#e99eb5",
                "#ffffff"
            ][Math.floor(Math.random() * 4)]

        });

    }

}

function animateCelebration() {

    fctx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    fireworks = fireworks.filter(p => p.life > 0);

    fireworks.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        fctx.globalAlpha = p.life / 100;
        fctx.fillStyle = p.color;

        fctx.beginPath();

        fctx.arc(
            p.x,
            p.y,
            2,
            0,
            Math.PI * 2
        );

        fctx.fill();

    });

    fctx.globalAlpha = 1;

    confetti = confetti.filter(
        p => p.y < fireCanvas.height + 30
    );

    confetti.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;
        p.rotation += 5;

        fctx.save();

        fctx.translate(p.x, p.y);

        fctx.rotate(
            p.rotation * Math.PI / 180
        );

        fctx.fillStyle = p.color;

        fctx.fillRect(
            -p.size / 2,
            -p.size / 2,
            p.size,
            p.size
        );

        fctx.restore();

    });

    requestAnimationFrame(animateCelebration);

}

animateCelebration();


// =====================================
// SURPRISE GIFT
// =====================================

const giftButton = document.getElementById("giftButton");
const modal = document.getElementById("surpriseModal");

let giftOpened = false;

function openSurprise() {

    if (giftOpened) return;

    giftOpened = true;

    giftButton.style.transform = "scale(1.15)";

    createConfetti();

    for (let i = 0; i < 6; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * fireCanvas.width,
                Math.random() * fireCanvas.height * 0.55
            );

        }, i * 350);

    }

    setTimeout(() => {

        modal.classList.add("show");

    }, 500);

}

function closeSurprise() {

    modal.classList.remove("show");

}

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeSurprise();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeSurprise();
    }

});

