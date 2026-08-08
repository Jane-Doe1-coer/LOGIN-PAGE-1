const scene = document.querySelector(".scene");
const pullChain = document.querySelector(".pull-chain");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");

/* LAMP CHAIN */

pullChain.addEventListener("click", () => {
    const isLit = scene.classList.toggle("is-lit");
    pullChain.classList.toggle("is-pulled", isLit);
});

/* PASSWORD VISIBILITY */

togglePassword.addEventListener(
    "click",
    () => {

        const isPassword =
            password.type === "password";

        password.type =
            isPassword
                ? "text"
                : "password";

        togglePassword.textContent =
            isPassword
                ? "◉"
                : "◉";
    }
);

/* LOGIN */

loginForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const email =
            document.getElementById("email").value;

        const pass =
            password.value;

        if (!email || !pass) {

            return;
        }

        const button =
            document.querySelector(".login-btn");

        button.innerHTML =
            "Logging in...";

        button.disabled = true;

        setTimeout(() => {

            button.innerHTML =
                "✓ Login Successful";

        }, 1200);

    }
);
