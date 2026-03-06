// Personalized Name Animation
const name = "Fatimah ❤️";
let index = 0;

function typeName() {
    if (index < name.length) {
        document.getElementById("name").innerHTML += name.charAt(index);
        index++;
        setTimeout(typeName, 150);
    }
}

// Typing Love Effect
const message = "Fatimah, you don’t even realize how special you are. Just your smile can make a bad day good. I like you—genuinely, respectfully, and deeply. You are amazing.❤️";
let i = 0;

function typeMessage() {
    if (i < message.length) {
        document.getElementById("typing").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeMessage, 80);
    }
}

// Love Message Popup
function showMessage() {
    let modal = new bootstrap.Modal(document.getElementById('loveModal'));
    modal.show();
}

// Permanent Message Storage
function saveMessage() {
    let text = document.getElementById("editableMessage").value;
    localStorage.setItem("loveMessage", text);
    document.getElementById("savedNotice").innerHTML = "Message saved forever ❤️";
}

// Load Saved Message (Permanent)
window.onload = function() {
    let music = document.getElementById("bgMusic");

    music.play().catch(() => {
        console.log("Autoplay blocked. User interaction needed.");
    });

    let saved = localStorage.getItem("loveMessage");
    if (saved) document.getElementById("editableMessage").value = saved;

    document.getElementById("loveMessage").innerHTML =
        saved || "You are special and appreciated ❤️";

    typeName();
    typeMessage();
    heartRain();
    starEffect();
    createParticles();
}

// Heart Rain Animation
function heartRain() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-20px";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 200);
}

// Floating Stars
function starEffect() {
    setInterval(() => {
        let star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.animationDuration = (Math.random() * 4 + 2) + "s";

        document.body.appendChild(star);

        setTimeout(() => star.remove(), 6000);
    }, 400);
}

// Particle Background
function createParticles() {
    setInterval(() => {
        let particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = Math.random() * 100 + "vh";
        particle.style.animationDuration = (Math.random() * 6 + 3) + "s";

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 8000);
    }, 500);
}

// Ripple Click Effect
document.addEventListener("click", function (e) {
    let ripple = document.createElement("div");
    ripple.className = "ripple";
    ripple.style.left = e.clientX + "px";
    ripple.style.top = e.clientY + "px";

    document.body.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
});

// Confetti Effect
function confettiEffect() {
    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}

// Chatbot Love Messages
const botResponses = [
    "I’m always here for you ❤️",
    "You are special and valued 🌸",
    "Talking to you makes me happy 💫",
    "Love is a beautiful feeling 💌",
    "I appreciate you more than words can say ❤️",
    "You deserve happiness always ✨",
    "I hope your day is amazing 🌹"
];

function sendMessage() {
    let input = document.getElementById("userInput").value;
    if (input.trim() === "") return;

    let chatBox = document.getElementById("chatBox");

    chatBox.innerHTML += `<p><strong>You:</strong> ${input}</p>`;

    let response = botResponses[Math.floor(Math.random() * botResponses.length)];
    chatBox.innerHTML += `<p><strong>Love Bot:</strong> ${response}</p>`;

    document.getElementById("userInput").value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Voice Love Message (Soft)
function speakLove() {

    let message = "Fatimah I don’t know how to explain it, but you make life feel brighter. Just seeing your smile makes everything feel better. You are not just special—you are a beautiful blessing. I respect you, I admire you, and I genuinely care about you.I don’t need perfection, I just need you being yourself. Because you are enough—more than enough. Your presence makes my heart calm and happy. I hope you always smile, always feel loved, and always know that you deserve the best.";

    let speech = new SpeechSynthesisUtterance(message);

    speech.rate = 0.9;   // soft speaking speed
    speech.pitch = 1.1;  // sweet tone
    speech.volume = 1;   // FULL voice volume

    let music = document.getElementById("bgMusic");

    // Reduce background music
    music.volume = 0.15;

    speech.onstart = function () {
        music.volume = 0.15;
    };

    speech.onend = function () {
        music.volume = 0.7; // restore music
    };

    window.speechSynthesis.speak(speech);
}