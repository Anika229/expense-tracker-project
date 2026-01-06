const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");

document.getElementById("toRegister").onclick = () => {
    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
};

document.getElementById("toLogin").onclick = () => {
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
};

// -------- REGISTER -------- //
document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPass").value;
    let pass2 = document.getElementById("regPass2").value;
    let msg = document.getElementById("regMsg");

    if (pass !== pass2) {
        msg.textContent = "Passwords do not match!";
        return;
    }

    let user = { name, email, pass };
    localStorage.setItem("user", JSON.stringify(user));

    msg.style.color = "green";
    msg.textContent = "Registered successfully!";
    e.target.reset();
});

// -------- LOGIN -------- //
document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPass").value;
    let msg = document.getElementById("loginMsg");

    let stored = JSON.parse(localStorage.getItem("user"));

    if (!stored) {
        msg.textContent = "No registered users yet!";
        return;
    }

    if (stored.email === email && stored.pass === pass) {
        msg.style.color = "green";
        msg.textContent = "Login successful!";
        setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 800);
    } else {
        msg.style.color = "red";
        msg.textContent = "Incorrect email or password!";
    }
});
