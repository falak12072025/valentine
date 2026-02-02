const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const song = document.getElementById("song");
const card = document.querySelector(".card");

/* Keep NO button movement (if you want it) */
window.onload = () => {
    const rect = noBtn.getBoundingClientRect();
    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
};

function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

/* YES CLICK → play music + show image */
yesBtn.addEventListener("click", () => {
    // 🎵 play music
    song.currentTime = 0;
    song.volume = 0.8;
    song.loop = true;
    song.play().catch(() => {
        alert("Tap YES once more to allow music 🎵");
    });

    // hide card
    card.style.display = "none";

    // create love page dynamically (IMAGE ADDED HERE)
    const lovePage = document.createElement("div");
    lovePage.className = "love-page";
    lovePage.innerHTML = `
        <img src="love.png" class="love-img" alt="Love">
        <h1>💖 THANKYOU SOOO MUCHHH BABY 💖</h1>
        <p>🌹 Happy Valentine’s Day My Love 🌹</p>
    `;

    document.body.appendChild(lovePage);
});