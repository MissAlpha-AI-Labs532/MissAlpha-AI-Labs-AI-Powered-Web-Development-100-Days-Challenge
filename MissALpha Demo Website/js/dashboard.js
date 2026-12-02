// ========================================
// LEARNSTACK DASHBOARD JS
// ========================================


// ========================================
// COURSE DATA
// ========================================

const dashboardCourses = [

    {
        name: "HTML Fundamentals",
        key: "html",
        icon: "bi-filetype-html"
    },

    {
        name: "CSS Mastery",
        key: "css",
        icon: "bi-filetype-css"
    },

    {
        name: "JavaScript Complete Course",
        key: "javascript",
        icon: "bi-filetype-js"
    },

    {
        name: "Python Programming",
        key: "python",
        icon: "bi-filetype-py"
    },

    {
        name: "Artificial Intelligence",
        key: "ai",
        icon: "bi-robot"
    },

    {
        name: "Cybersecurity Fundamentals",
        key: "cybersecurity",
        icon: "bi-shield-lock"
    },

    {
        name: "Data Analytics",
        key: "data",
        icon: "bi-bar-chart"
    },

    {
        name: "Cloud & DevOps",
        key: "cloud",
        icon: "bi-cloud"
    },

    {
        name: "Career & Placement",
        key: "career",
        icon: "bi-briefcase"
    }

];


// ========================================
// CALCULATE COMPLETED UNITS
// ========================================

let completedUnits = 0;

let notesCount = 0;


dashboardCourses.forEach(function(course) {

    for (let unit = 1; unit <= 10; unit++) {

        const completed =
            localStorage.getItem(
                "completed_" +
                course.key +
                "_" +
                unit
            );

        if (completed === "true") {

            completedUnits++;

        }


        const notes =
            localStorage.getItem(
                "notes_" +
                course.key +
                "_" +
                unit
            );

        if (notes && notes.trim() !== "") {

            notesCount++;

        }

    }

});


// ========================================
// OVERALL PROGRESS
// ========================================

const totalUnits =
    dashboardCourses.length * 10;

const overallProgress =
    Math.round(
        (completedUnits / totalUnits) * 100
    );


// ========================================
// SET STATISTICS
// ========================================

const enrolledCourses =
    document.getElementById(
        "enrolledCourses"
    );

const completedUnitsElement =
    document.getElementById(
        "completedUnits"
    );

const overallProgressElement =
    document.getElementById(
        "overallProgress"
    );

const notesCreatedElement =
    document.getElementById(
        "notesCreated"
    );


if (enrolledCourses) {

    enrolledCourses.textContent =
        dashboardCourses.length;

}


if (completedUnitsElement) {

    completedUnitsElement.textContent =
        completedUnits;

}


if (overallProgressElement) {

    overallProgressElement.textContent =
        overallProgress + "%";

}


if (notesCreatedElement) {

    notesCreatedElement.textContent =
        notesCount;

}


// ========================================
// CONTINUE LEARNING
// ========================================

const continueLearning =
    document.getElementById(
        "continueLearning"
    );


if (continueLearning) {

    let continueCourse =
        "javascript";

    let continueUnit =
        1;


    // Find first incomplete unit
    outerLoop:

    for (let course of dashboardCourses) {

        for (let unit = 1; unit <= 3; unit++) {

            const completed =
                localStorage.getItem(
                    "completed_" +
                    course.key +
                    "_" +
                    unit
                );

            if (completed !== "true") {

                continueCourse =
                    course.key;

                continueUnit =
                    unit;

                break outerLoop;

            }

        }

    }


    const selectedCourse =
        dashboardCourses.find(
            course =>
                course.key === continueCourse
        );


    continueLearning.innerHTML = `

        <div class="continue-left">

            <div class="continue-icon">

                <i class="bi ${selectedCourse.icon}"></i>

            </div>

            <div>

                <h3>
                    ${selectedCourse.name}
                </h3>

                <p>
                    Continue with Unit ${continueUnit}
                </p>

            </div>

        </div>


        <a
            href="learning.html?course=${continueCourse}&unit=${continueUnit}"
            class="continue-btn">

            Continue Learning

            <i class="bi bi-arrow-right"></i>

        </a>

    `;

}


// ========================================
// DASHBOARD COURSES
// ========================================

const dashboardCoursesContainer =
    document.getElementById(
        "dashboardCourses"
    );


if (dashboardCoursesContainer) {

    dashboardCoursesContainer.innerHTML = "";


    dashboardCourses.forEach(function(course) {


        let completed = 0;


        for (let unit = 1; unit <= 10; unit++) {

            const isCompleted =
                localStorage.getItem(
                    "completed_" +
                    course.key +
                    "_" +
                    unit
                );

            if (isCompleted === "true") {

                completed++;

            }

        }


        const percentage =
            Math.round(
                (completed / 10) * 100
            );


        const card =
            document.createElement("div");


        card.className =
            "dashboard-course";


        card.innerHTML = `

            <div class="course-card-top">

                <div class="course-card-icon">

                    <i class="bi ${course.icon}"></i>

                </div>


                <span class="course-status">

                    ${percentage === 100
                        ? "Completed"
                        : "In Progress"
                    }

                </span>

            </div>


            <h3>
                ${course.name}
            </h3>


            <p>
                ${completed} of 10 units completed
            </p>


            <div class="course-progress-info">

                <span>
                    Progress
                </span>

                <span>
                    ${percentage}%
                </span>

            </div>


            <div class="course-progress">

                <div
                    style="width: ${percentage}%">
                </div>

            </div>


            <a
                href="course-details.html?course=${course.key}"
                class="course-open">

                Open Course

                <i class="bi bi-arrow-right"></i>

            </a>

        `;


        dashboardCoursesContainer
            .appendChild(card);

    });

}


// ========================================
// GOAL PROGRESS
// ========================================

const goalProgress =
    document.getElementById(
        "goalProgress"
    );

const goalProgressBar =
    document.getElementById(
        "goalProgressBar"
    );


if (goalProgress) {

    goalProgress.textContent =
        overallProgress + "%";

}


if (goalProgressBar) {

    goalProgressBar.style.width =
        overallProgress + "%";

}


// ========================================
// NAVBAR SCROLL
// ========================================

window.addEventListener(
    "scroll",
    function() {

        const navbar =
            document.querySelector(
                ".navbar"
            );

        if (!navbar) return;


        if (window.scrollY > 50) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);


// ========================================
// CONSOLE
// ========================================

console.log(
    "LearnStack Dashboard Loaded 🚀"
);