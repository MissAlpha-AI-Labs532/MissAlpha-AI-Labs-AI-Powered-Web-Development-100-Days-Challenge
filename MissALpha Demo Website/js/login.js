// =========================================
// LEARNSTACK LOGIN JAVASCRIPT
// =========================================

const loginForm = document.getElementById("loginForm");

const loginEmail = document.getElementById("loginEmail");

const loginPassword =
    document.getElementById("loginPassword");

const passwordToggle =
    document.getElementById("passwordToggle");


// =========================================
// SHOW / HIDE PASSWORD
// =========================================

if (passwordToggle) {

    passwordToggle.addEventListener("click", function () {

        if (loginPassword.type === "password") {

            loginPassword.type = "text";

            passwordToggle.innerHTML =
                '<i class="bi bi-eye-slash"></i>';

        } else {

            loginPassword.type = "password";

            passwordToggle.innerHTML =
                '<i class="bi bi-eye"></i>';
        }

    });

}


// =========================================
// LOGIN FORM
// =========================================

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const email =
            loginEmail.value.trim();

        const password =
            loginPassword.value;


        // =====================================
        // BASIC VALIDATION
        // =====================================

        if (email === "") {

            showLoginMessage(
                "Please enter your email.",
                "error"
            );

            loginEmail.focus();

            return;
        }


        if (password === "") {

            showLoginMessage(
                "Please enter your password.",
                "error"
            );

            loginPassword.focus();

            return;
        }


        // =====================================
        // GET REGISTERED USER
        // =====================================

        const savedUser =
            localStorage.getItem("learnstackUser");


        // Agar koi account registered nahi hai

        if (!savedUser) {

            showLoginMessage(
                "No account found. Please create an account first.",
                "error"
            );

            return;
        }


        // Convert JSON string to object

        const user =
            JSON.parse(savedUser);


        // =====================================
        // CHECK EMAIL + PASSWORD
        // =====================================

        if (
            email === user.email &&
            password === user.password
        ) {

            // Login successful

            localStorage.setItem(
                "learnstackLoggedIn",
                "true"
            );

            localStorage.setItem(
                "learnstackUserName",
                user.name
            );

            localStorage.setItem(
                "learnstackUserEmail",
                user.email
            );


            // Success message

            showLoginMessage(
                "Login successful! Redirecting...",
                "success"
            );


            // Change button

            const loginButton =
                loginForm.querySelector(
                    'button[type="submit"]'
                );


            if (loginButton) {

                loginButton.innerHTML =
                    '<i class="bi bi-check-circle"></i> Login Successful';

                loginButton.disabled = true;

            }


            // Redirect dashboard

            setTimeout(function () {

                window.location.href =
                    "dashboard.html";

            }, 1200);


        } else {

            // Wrong credentials

            showLoginMessage(
                "Invalid email or password.",
                "error"
            );

        }

    });

}


// =========================================
// MESSAGE FUNCTION
// =========================================

function showLoginMessage(message, type) {

    const oldMessage =
        document.querySelector(".login-message");

    if (oldMessage) {
        oldMessage.remove();
    }


    const messageBox =
        document.createElement("div");


    messageBox.className =
        "login-message " + type;


    messageBox.innerHTML = `
        <i class="bi ${
            type === "success"
                ? "bi-check-circle-fill"
                : "bi-exclamation-circle-fill"
        }"></i>

        <span>${message}</span>
    `;


    loginForm.prepend(messageBox);


    if (type === "error") {

        setTimeout(function () {

            if (messageBox) {
                messageBox.remove();
            }

        }, 3000);

    }

}


// =========================================
// GOOGLE LOGIN DEMO
// =========================================

const googleButton =
    document.querySelector(".google-btn");

if (googleButton) {

    googleButton.addEventListener("click", function () {

        alert(
            "Google Login will be connected later with Google Authentication."
        );

    });

}


console.log("LearnStack Login System Loaded");