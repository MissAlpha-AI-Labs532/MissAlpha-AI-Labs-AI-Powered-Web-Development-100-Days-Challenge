// ========================================
// LEARNSTACK COURSES JS
// SEARCH + FILTER
// ========================================


// ========================================
// GET HTML ELEMENTS
// ========================================

const searchInput = document.getElementById("courseSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const courseItems = document.querySelectorAll(".course-item");

const noResult = document.getElementById("noResult");


// ========================================
// FILTER COURSES FUNCTION
// ========================================

function filterCourses() {

    // Search box ki value
    const searchValue = searchInput.value
        .toLowerCase()
        .trim();


    // Active filter button
    const activeButton =
        document.querySelector(".filter-btn.active");


    // Active category
    const selectedCategory =
        activeButton
            ? activeButton.getAttribute("data-filter")
            : "all";


    // Visible courses count
    let visibleCourses = 0;


    // ========================================
    // CHECK EVERY COURSE
    // ========================================

    courseItems.forEach(function (course) {

        // Course category
        const category =
            course.getAttribute("data-category");


        // Course name
        const courseName =
            course.getAttribute("data-name")
                .toLowerCase();


        // ========================================
        // CATEGORY MATCH
        // ========================================

        const categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;


        // ========================================
        // SEARCH MATCH
        // ========================================

        const searchMatch =
            courseName.includes(searchValue);


        // ========================================
        // SHOW COURSE
        // ========================================

        if (categoryMatch && searchMatch) {

            course.style.display = "";

            visibleCourses++;

        }


        // ========================================
        // HIDE COURSE
        // ========================================

        else {

            course.style.display = "none";

        }

    });


    // ========================================
    // NO RESULT
    // ========================================

    if (visibleCourses === 0) {

        noResult.style.display = "block";

    }

    else {

        noResult.style.display = "none";

    }

}


// ========================================
// SEARCH EVENT
// ========================================

searchInput.addEventListener(
    "input",
    function () {

        filterCourses();

    }
);


// ========================================
// FILTER BUTTON EVENT
// ========================================

filterButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            // Remove active from all buttons
            filterButtons.forEach(
                function (btn) {

                    btn.classList.remove("active");

                }
            );


            // Add active to clicked button
            this.classList.add("active");


            // Filter courses
            filterCourses();

        }
    );

});


// ========================================
// PAGE LOAD
// ========================================

filterCourses();


// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

window.addEventListener(
    "scroll",
    function () {

        const navbar =
            document.querySelector(".navbar");


        if (!navbar) {
            return;
        }


        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        }

        else {

            navbar.classList.remove("scrolled");

        }

    }
);


// ========================================
// CONSOLE MESSAGE
// ========================================

console.log(
    "LearnStack Courses JS Loaded Successfully 🚀"
);