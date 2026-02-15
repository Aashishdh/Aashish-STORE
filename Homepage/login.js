const modal = document.getElementById("authModal");
const signinForm = document.getElementById("signinForm");
const registerForm = document.getElementById("registerForm");

const loginBtn = document.querySelector(".login-btn");
const loginText = loginBtn.querySelector("span");

const goRegister = document.getElementById("goRegister");
const goSignin = document.getElementById("goSignin");

// RESET FORM
function resetForms() {
    document.querySelectorAll("#authModal input").forEach(input => {
        input.value = "";
        input.checked = false;
    });

    document.querySelectorAll(".message").forEach(msg => {
        msg.textContent = "";
        msg.style.color = "red";
    });

    signinForm.classList.add("active");
    registerForm.classList.remove("active");
}

// OPEN OR LOGOUT
loginBtn.addEventListener("click", function () {
    if (localStorage.getItem("loggedIn") === "true") {
        localStorage.removeItem("loggedIn");
        loginText.textContent = "Login";
    } else {
        resetForms();
        modal.style.display = "block";
    }
});

// CLOSE
document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
};

// SWITCH FORMS
goRegister.onclick = () => {
    signinForm.classList.remove("active");
    registerForm.classList.add("active");
};

goSignin.onclick = () => {
    registerForm.classList.remove("active");
    signinForm.classList.add("active");
};

// REGISTER
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.getElementById("regInput").value;
    const password = document.getElementById("regPassword").value;
    const agree = document.getElementById("agreeTerms").checked;
    const message = document.getElementById("registerMessage");

    if (password.length < 4) {
        message.textContent = "Password must be 4 characters or more!";
        return;
    }

    if (!agree) {
        message.textContent = "You must agree to Terms & Conditions!";
        return;
    }

    const user = { input, password };
    localStorage.setItem("user", JSON.stringify(user));

    message.style.color = "green";
    message.textContent = "Registration successful!";
});

// LOGIN
signinForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.getElementById("loginInput").value;
    const password = document.getElementById("loginPassword").value;
    const remember = document.getElementById("rememberMe").checked;
    const message = document.getElementById("loginMessage");

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        message.textContent = "Please register first!";
        return;
    }

    if (input === savedUser.input && password === savedUser.password) {

        message.style.color = "green";
        message.textContent = "Login successful!";

        if (remember) {
            localStorage.setItem("loggedIn", "true");
        }

        loginText.textContent = "Logout";
        modal.style.display = "none";

    } else {
        message.textContent = "Invalid credentials!";
    }
});

// REMEMBER LOGIN
if (localStorage.getItem("loggedIn") === "true") {
    loginText.textContent = "Logout";
}
