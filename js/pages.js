// Password Settings

const CORRECT_PASSWORD = "Nour";

// Password Elements

const passwordForm = document.getElementById("password-form");

const passwordInput = document.getElementById("password-input");

const passwordError = document.getElementById("password-error");


// Check Password

passwordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === CORRECT_PASSWORD) {

        passwordError.style.color = "#e8c77b";

        passwordError.textContent = "Access Granted ✨";

        sessionStorage.setItem("surpriseUnlocked", "true");

        setTimeout(() => {

            window.location.href = "home.html";

        }, 1000);

    } else {

        passwordError.textContent =
            "Oops! That's not the right password. Try again.";

        passwordInput.value = "";

        passwordInput.focus();

    }

});