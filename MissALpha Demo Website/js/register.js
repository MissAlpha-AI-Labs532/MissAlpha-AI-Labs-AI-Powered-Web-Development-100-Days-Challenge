// =========================================
// LEARNSTACK REGISTRATION JAVASCRIPT
// =========================================

// Get Elements
const registerForm = document.getElementById("registerForm");

const registerName = document.getElementById("registerName");

const registerEmail = document.getElementById("registerEmail");

const registerPhone = document.getElementById("registerPhone");

const learningGoal = document.getElementById("learningGoal");

const registerPassword =
    document.getElementById("registerPassword");

const confirmPassword =
    document.getElementById("confirmPassword");

const termsCheckbox =
    document.getElementById("termsCheckbox");

const registerMessage =
    document.getElementById("registerMessage");


// =========================================
// SHOW / HIDE PASSWORD
// =========================================

const registerPasswordToggle =
    document.getElementById("registerPasswordToggle");

if (registerPasswordToggle) {

    registerPasswordToggle.addEventListener("click", function () {

        if (registerPassword.type === "password") {

            registerPassword.type = "text";

            registerPasswordToggle.innerHTML =
                '<i class="bi bi-eye-slash"></i>';

        } else {

            registerPassword.type = "password";

            registerPasswordToggle.innerHTML =
                '<i class="bi bi-eye"></i>';

        }

    });

}


// =========================================
// SHOW / HIDE CONFIRM PASSWORD
// =========================================

const confirmPasswordToggle =
    document.getElementById("confirmPasswordToggle");

if (confirmPasswordToggle) {

    confirmPasswordToggle.addEventListener("click", function () {

        if (confirmPassword.type === "password") {

            confirmPassword.type = "text";

            confirmPasswordToggle.innerHTML =
                '<i class="bi bi-eye-slash"></i>';

        } else {

            confirmPassword.type = "password";

            confirmPasswordToggle.innerHTML =
                '<i class="bi bi-eye"></i>';

        }

    });

}


// =========================================
// REGISTRATION FORM
// =========================================

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get Values
        const name =
            registerName.value.trim();

        const email =
            registerEmail.value.trim();

        const phone =
            registerPhone.value.trim();

        const goal =
            learningGoal.value;

        const password =
            registerPassword.value;

        const confirm =
            confirmPassword.value;


        // =====================================
        // NAME VALIDATION
        // =====================================

        if (name === "") {

            showRegisterMessage(
                "Please enter your full name.",
                "error"
            );

            registerName.focus();

            return;
        }


        if (name.length < 3) {

            showRegisterMessage(
                "Name must contain at least 3 characters.",
                "error"
            );

            registerName.focus();

            return;
        }


        // =====================================
        // EMAIL VALIDATION
        // =====================================

        if (email === "") {

            showRegisterMessage(
                "Please enter your email address.",
                "error"
            );

            registerEmail.focus();

            return;
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            showRegisterMessage(
                "Please enter a valid email address.",
                "error"
            );

            registerEmail.focus();

            return;
        }


        // =====================================
        // PHONE VALIDATION
        // =====================================

        if (phone !== "") {

            const phonePattern =
                /^[6-9]\d{9}$/;


            if (!phonePattern.test(phone)) {

                showRegisterMessage(
                    "Please enter a valid 10-digit phone number.",
                    "error"
                );

                registerPhone.focus();

                return;
            }

        }


        // =====================================
        // LEARNING GOAL
        // =====================================

        if (goal === "") {

            showRegisterMessage(
                "Please select your learning goal.",
                "error"
            );

            learningGoal.focus();

            return;
        }


        // =====================================
        // PASSWORD VALIDATION
        // =====================================

        if (password === "") {

            showRegisterMessage(
                "Please create a password.",
                "error"
            );

            registerPassword.focus();

            return;
        }


        if (password.length < 6) {

            showRegisterMessage(
                "Password must be at least 6 characters.",
                "error"
            );

            registerPassword.focus();

            return;
        }


        // =====================================
        // CONFIRM PASSWORD
        // =====================================

        if (confirm === "") {

            showRegisterMessage(
                "Please confirm your password.",
                "error"
            );

            confirmPassword.focus();

            return;
        }


        if (password !== confirm) {

            showRegisterMessage(
                "Passwords do not match.",
                "error"
            );

            confirmPassword.focus();

            return;
        }


        // =====================================
        // TERMS & CONDITIONS
        // =====================================

        if (!termsCheckbox.checked) {

            showRegisterMessage(
                "Please accept the Terms & Conditions.",
                "error"
            );

            return;
        }


        // =====================================
        // CREATE USER OBJECT
        // =====================================

        const userData = {

            name: name,

            email: email,

            phone: phone,

            goal: goal,

            password: password

        };


        // =====================================
        // SAVE USER DATA
        // =====================================

        localStorage.setItem(
            "learnstackUser",
            JSON.stringify(userData)
        );


        // Login status false
        // User must login from login page
        localStorage.setItem(
            "learnstackLoggedIn",
            "false"
        );


        // Save name and email
        localStorage.setItem(
            "learnstackUserName",
            name
        );

        localStorage.setItem(
            "learnstackUserEmail",
            email
        );


        // =====================================
        // SUCCESS MESSAGE
        // =====================================

        showRegisterMessage(
            "Registration successful! Opening login page...",
            "success"
        );


        // =====================================
        // DISABLE BUTTON
        // =====================================

        const registerButton =
            document.getElementById("registerButton");


        if (registerButton) {

            registerButton.disabled = true;

            registerButton.innerHTML =
                '<i class="bi bi-check-circle"></i> Account Created';

        }


        // =====================================
        // OPEN LOGIN PAGE
        // =====================================

        setTimeout(function () {

            window.location.href = "login.html";

        }, 1500);

    });

}


// =========================================
// SHOW MESSAGE FUNCTION
// =========================================

function showRegisterMessage(message, type) {

    if (!registerMessage) {
        return;
    }


    registerMessage.innerHTML = `

        <div class="register-message ${type}">

            <i class="bi ${
                type === "success"
                    ? "bi-check-circle-fill"
                    : "bi-exclamation-circle-fill"
            }"></i>

            <span>${message}</span>

        </div>

    `;

}


// =========================================
// PHONE - ONLY NUMBERS
// =========================================

if (registerPhone) {

    registerPhone.addEventListener("input", function () {

        this.value =
            this.value.replace(/\D/g, "");

    });

}


// =========================================
// PAGE LOAD MESSAGE
// =========================================

console.log(
    "LearnStack Registration System Loaded Successfully"
);