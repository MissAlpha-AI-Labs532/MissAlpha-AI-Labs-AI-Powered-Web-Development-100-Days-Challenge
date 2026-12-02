
// ==============================
// LEARNSTACK JAVASCRIPT
// ==============================

console.log("LearnStack loaded successfully!");


// ==============================
// NAVBAR SHADOW ON SCROLL
// ==============================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 5px 25px rgba(0,0,0,0.25)";

    } else {

        navbar.style.boxShadow = "none";

    }

});
