// ==============================
// LOADING SCREEN
// ==============================

const progress = document.getElementById("progress");
const percentage = document.getElementById("percentage");

let loadingValue = 0;

if (progress && percentage) {

    const loadingInterval = setInterval(() => {

        loadingValue++;

        progress.style.width = loadingValue + "%";
        percentage.textContent = loadingValue + "%";

        if (loadingValue >= 100) {

            clearInterval(loadingInterval);

            setTimeout(() => {
                window.location.href = "password.html";
            }, 700);

        }

    }, 35);

}


// ==============================
// SNOWFALL EFFECT
// ==============================

const snowContainer = document.getElementById("snow");

function createSnowflake() {

    if (!snowContainer) return;

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "%";

    snowflake.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snowflake.style.opacity =
        Math.random() * 0.6 + 0.2;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 11000);

}

if (snowContainer) {
    setInterval(createSnowflake, 250);
}