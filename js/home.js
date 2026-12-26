// ==============================
// HOME PAGE
// ==============================

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const musicStatus = document.getElementById("music-status");
const discoverButton = document.getElementById("discover-btn");

// ==============================
// AUTO MUSIC
// ==============================

let isPlaying = false;

async function playMusic() {
    if (!music) return;

    try {
        await music.play();
        isPlaying = true;

        if (musicStatus) musicStatus.textContent = "Music On";
        if (musicButton) musicButton.classList.add("playing");

    } catch (error) {
        isPlaying = false;

        if (musicStatus) musicStatus.textContent = "Play Music";

        console.log("Autoplay blocked:", error);
    }
}

playMusic();

document.addEventListener("pointerdown", () => {
    if (!isPlaying) playMusic();
}, { once: true });

// ==============================
// MUSIC BUTTON
// ==============================

if (musicButton) {
    musicButton.addEventListener("click", async () => {

        if (isPlaying) {
            music.pause();
            isPlaying = false;

            musicStatus.textContent = "Play Music";
            musicButton.classList.remove("playing");

        } else {
            await playMusic();
        }

    });
}

// ==============================
// TYPEWRITER EFFECT
// ==============================

const welcomeMessage = document.getElementById("welcome-message");

function typeMessage() {
    if (!welcomeMessage) return;

    const message = welcomeMessage.dataset.message;
    let index = 0;

    welcomeMessage.textContent = "";

    function writeCharacter() {
        if (index < message.length) {
            welcomeMessage.textContent += message[index];
            index++;

            setTimeout(writeCharacter, 65);
        } else {
            welcomeMessage.classList.add("typing-done");
        }
    }

    writeCharacter();
}

typeMessage();

// ==============================
// NEXT PAGE
// ==============================

if (discoverButton) {
    discoverButton.addEventListener("click", () => {
        window.location.href = "santa.html";
    });
}