
const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");

function moveNo() {
    noButton.style.position = "fixed";

    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    noButton.style.left =
        Math.max(10, Math.random() * maxX) + "px";

    noButton.style.top =
        Math.max(10, Math.random() * maxY) + "px";
}

noButton.addEventListener("mouseover", moveNo);

noButton.addEventListener("touchstart", function(e) {
    e.preventDefault();
    moveNo();
});

yesButton.addEventListener("click", showLove);

function showLove() {
    document.getElementById("question").style.display = "none";
    document.getElementById("result").style.display = "block";

    createConfetti();
}

function createConfetti() {
    const emojis = ["❤️", "💗", "💕", "💖", "🌸", "✨", "💝"];

    for (let i = 0; i < 70; i++) {
        const item = document.createElement("div");

        item.className = "confetti";
        item.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.left = Math.random() * 100 + "vw";
        item.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        item.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 7000);
    }
}
