
// =====================================
// ARTHAMITRA - AUTHENTICATION
// =====================================

function authText(key, fallback) {
    if (typeof window.t === "function") {
        return window.t("auth." + key, fallback);
    }
    return fallback;
}

// Switch between Login and Register
window.showAuth = function (type) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");
    const message = document.getElementById("message");

    if (!loginForm || !registerForm) return;

    const isLogin = type === "login";

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    loginTab?.classList.toggle("active", isLogin);
    registerTab?.classList.toggle("active", !isLogin);

    if (message) message.textContent = "";
};

// Display messages
function showMessage(message, success = false) {
    const element = document.getElementById("message");

    if (!element) return;

    element.textContent = message;
    element.style.color = success ? "#176b4b" : "#b42318";
}

// Login validation
function validPhone(phone) {
    return /^\d{10}$/.test(phone);
}

function validPin(pin) {
    return /^\d{4}$/.test(pin);
}

// Initialize forms safely
function initializeAuth() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (!loginForm || !registerForm) return;

    // LOGIN
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const phone = document.getElementById("loginPhone").value.trim();
        const pin = document.getElementById("loginPin").value.trim();

        if (!validPhone(phone)) {
            showMessage("Enter a valid 10-digit mobile number.");
            return;
        }

        if (!validPin(pin)) {
            showMessage("PIN must contain exactly 4 digits.");
            return;
        }

        try {
            showMessage("Logging in...", true);

            const result = await window.api("POST", "/api/login", {
                phone: phone,
                pin: pin
            });

            if (result.ok) {
                showMessage("Login successful! Redirecting...", true);
                window.location.href = "/dashboard.html";
            } else {
                showMessage("Login failed. Please try again.");
            }

        } catch (error) {
            showMessage(error.message || "Unable to login. Please try again.");
        }
    });

    // REGISTER
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const pin = document.getElementById("regPin").value.trim();
        const language = document.getElementById("regLanguage").value;
        const age = Number(document.getElementById("regAge").value);
        const gender = document.getElementById("regGender").value;
        const bank = document.getElementById("regBank").value;
        const insurance = document.getElementById("regInsurance").value;

        if (!name) {
            showMessage("Please enter your name.");
            return;
        }

        if (!validPhone(phone)) {
            showMessage("Enter a valid 10-digit mobile number.");
            return;
        }

        if (!validPin(pin)) {
            showMessage("PIN must contain exactly 4 digits.");
            return;
        }

        if (!Number.isInteger(age) || age < 18 || age > 120) {
            showMessage("Please enter a valid age.");
            return;
        }

        if (!gender || !bank || !insurance) {
            showMessage("Please complete all registration fields.");
            return;
        }

        try {
            showMessage("Creating your account...", true);

            const result = await window.api("POST", "/api/register", {
                name: name,
                phone: phone,
                pin: pin,
                language: language,
                age: age,
                gender: gender === "prefer_not" ? null : gender,
                has_bank_account: bank === "yes",
                has_insurance: insurance === "yes"
            });

            if (result.ok) {
                showMessage("Registration successful! Redirecting...", true);
                window.location.href = "/dashboard.html";
            } else {
                showMessage("Registration failed. Please try again.");
            }

        } catch (error) {
            showMessage(error.message || "Unable to register. Please try again.");
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAuth);
} else {
    initializeAuth();
}
