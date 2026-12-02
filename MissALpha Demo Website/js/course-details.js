// ========================================
// LEARNSTACK COURSE DETAILS JS
// DYNAMIC COURSES + UNITS
// ========================================

// ----------------------------------------
// COURSE DATA
// ----------------------------------------

const courses = {

    html: {
        category: "Web Development",
        title: "HTML Fundamentals",
        description: "Learn the fundamentals of HTML and build the structure of modern websites.",
        units: 10,
        duration: "4 Weeks",
        level: "Beginner",
        icon: "bi-filetype-html",

        learning: [
            "HTML document structure",
            "HTML elements and attributes",
            "Forms and input fields",
            "Tables and lists",
            "Semantic HTML",
            "Links and multimedia",
            "Page structure",
            "Accessibility basics"
        ],

        unitsList: [
            "Introduction to HTML",
            "HTML Elements & Attributes",
            "Links, Images & Multimedia",
            "HTML Forms",
            "Tables & Lists",
            "Semantic HTML",
            "HTML5 Features",
            "Accessibility",
            "SEO Friendly HTML",
            "HTML Project"
        ]
    },

    css: {
        category: "Web Development",
        title: "CSS Mastery",
        description: "Master CSS and create beautiful, responsive and modern websites.",
        units: 10,
        duration: "5 Weeks",
        level: "Beginner to Intermediate",
        icon: "bi-filetype-css",

        learning: [
            "CSS selectors",
            "Colors and typography",
            "Box model",
            "Flexbox",
            "CSS Grid",
            "Responsive design",
            "Animations",
            "Modern UI design"
        ],

        unitsList: [
            "Introduction to CSS",
            "Selectors & Properties",
            "Colors, Fonts & Text",
            "Box Model",
            "Flexbox",
            "CSS Grid",
            "Responsive Design",
            "CSS Animations",
            "Advanced CSS",
            "CSS Project"
        ]
    },

    javascript: {
        category: "Web Development",
        title: "JavaScript Complete Course",
        description: "Learn JavaScript from basics to advanced concepts and build interactive web applications.",
        units: 10,
        duration: "8 Weeks",
        level: "Beginner to Advanced",
        icon: "bi-filetype-js",

        learning: [
            "JavaScript fundamentals",
            "Variables and data types",
            "Functions",
            "Arrays and objects",
            "DOM manipulation",
            "Events",
            "ES6 features",
            "API and Fetch"
        ],

        unitsList: [
            "Introduction to JavaScript",
            "Variables & Data Types",
            "Operators & Conditions",
            "Functions",
            "Arrays & Objects",
            "DOM Manipulation",
            "Events",
            "ES6 Features",
            "Fetch API",
            "JavaScript Project"
        ]
    },

    python: {
        category: "Programming",
        title: "Python Programming",
        description: "Learn Python programming from basics and build real-world applications.",
        units: 10,
        duration: "8 Weeks",
        level: "Beginner to Advanced",
        icon: "bi-filetype-py",

        learning: [
            "Python fundamentals",
            "Variables and data types",
            "Conditions and loops",
            "Functions",
            "Lists and dictionaries",
            "Object-oriented programming",
            "File handling",
            "Python projects"
        ],

        unitsList: [
            "Introduction to Python",
            "Variables & Data Types",
            "Conditions & Loops",
            "Functions",
            "Lists & Tuples",
            "Dictionaries & Sets",
            "OOP in Python",
            "File Handling",
            "Modules & Libraries",
            "Python Project"
        ]
    },

    ai: {
        category: "Artificial Intelligence",
        title: "Artificial Intelligence",
        description: "Understand the fundamentals of Artificial Intelligence and explore modern AI technologies.",
        units: 10,
        duration: "8 Weeks",
        level: "Beginner",
        icon: "bi-robot",

        learning: [
            "Introduction to AI",
            "Machine Learning basics",
            "AI algorithms",
            "Neural networks",
            "Natural Language Processing",
            "Computer Vision",
            "Generative AI",
            "AI projects"
        ],

        unitsList: [
            "Introduction to AI",
            "AI & Machine Learning",
            "AI Algorithms",
            "Neural Networks",
            "Natural Language Processing",
            "Computer Vision",
            "Generative AI",
            "AI Tools",
            "AI Applications",
            "AI Project"
        ]
    },

    cybersecurity: {
        category: "Cybersecurity",
        title: "Cybersecurity Fundamentals",
        description: "Learn the fundamentals of cybersecurity and understand how to protect digital systems.",
        units: 10,
        duration: "6 Weeks",
        level: "Beginner",
        icon: "bi-shield-lock",

        learning: [
            "Cybersecurity fundamentals",
            "Threats and vulnerabilities",
            "Network security",
            "Authentication",
            "Encryption",
            "Web security",
            "Security tools",
            "Cybersecurity practices"
        ],

        unitsList: [
            "Introduction to Cybersecurity",
            "Cyber Threats",
            "Network Security",
            "Authentication",
            "Encryption",
            "Web Security",
            "Malware & Attacks",
            "Security Tools",
            "Cybersecurity Best Practices",
            "Security Project"
        ]
    },

    data: {
        category: "Data & Analytics",
        title: "Data Analytics",
        description: "Learn how to analyze data and turn information into useful business insights.",
        units: 10,
        duration: "7 Weeks",
        level: "Beginner",
        icon: "bi-bar-chart",

        learning: [
            "Data analytics fundamentals",
            "Data collection",
            "Data cleaning",
            "Excel basics",
            "SQL fundamentals",
            "Data visualization",
            "Business analytics",
            "Data projects"
        ],

        unitsList: [
            "Introduction to Data Analytics",
            "Data Collection",
            "Data Cleaning",
            "Excel for Data Analysis",
            "SQL Basics",
            "Data Visualization",
            "Statistics Basics",
            "Business Analytics",
            "Data Tools",
            "Data Analytics Project"
        ]
    },

    cloud: {
        category: "Cloud & DevOps",
        title: "Cloud & DevOps",
        description: "Understand cloud computing, DevOps practices and modern deployment workflows.",
        units: 10,
        duration: "8 Weeks",
        level: "Beginner",
        icon: "bi-cloud",

        learning: [
            "Cloud computing fundamentals",
            "Cloud services",
            "Linux basics",
            "Git and GitHub",
            "CI/CD",
            "Docker basics",
            "Deployment",
            "DevOps practices"
        ],

        unitsList: [
            "Introduction to Cloud",
            "Cloud Computing",
            "Linux Fundamentals",
            "Git & GitHub",
            "CI/CD",
            "Docker",
            "Cloud Services",
            "Deployment",
            "DevOps Practices",
            "Cloud Project"
        ]
    },

    career: {
        category: "Career & Placement",
        title: "Career & Placement",
        description: "Prepare yourself for technical interviews, jobs and a successful career in IT.",
        units: 10,
        duration: "4 Weeks",
        level: "All Levels",
        icon: "bi-briefcase",

        learning: [
            "Resume building",
            "LinkedIn profile",
            "Interview preparation",
            "Technical interviews",
            "HR interviews",
            "Communication skills",
            "Portfolio building",
            "Job search strategy"
        ],

        unitsList: [
            "Career Planning",
            "Resume Building",
            "LinkedIn Profile",
            "Portfolio Development",
            "Technical Interview",
            "HR Interview",
            "Communication Skills",
            "Job Search",
            "Freelancing",
            "Career Project"
        ]
    }
};


// ----------------------------------------
// GET COURSE FROM URL
// ----------------------------------------

const urlParams = new URLSearchParams(window.location.search);

const courseName = urlParams.get("course") || "javascript";

const course = courses[courseName] || courses.javascript;


// ----------------------------------------
// SET COURSE BASIC INFORMATION
// ----------------------------------------

document.getElementById("courseCategory").textContent =
    course.category;

document.getElementById("courseTitle").textContent =
    course.title;

document.getElementById("courseDescription").textContent =
    course.description;

document.getElementById("courseUnits").textContent =
    course.units + " Units";

document.getElementById("courseDuration").textContent =
    course.duration;

document.getElementById("courseLevel").textContent =
    course.level;


// ----------------------------------------
// COURSE ICON
// ----------------------------------------

const courseIcon = document.getElementById("courseIcon");

if (courseIcon) {
    courseIcon.className = "bi " + course.icon;
}


// ----------------------------------------
// WHAT YOU WILL LEARN
// ----------------------------------------

const learningGrid = document.getElementById("learningGrid");

if (learningGrid) {

    learningGrid.innerHTML = "";

    course.learning.forEach(function (item) {

        const learningCard = document.createElement("div");

        learningCard.className = "learning-card";

        learningCard.innerHTML = `
            <i class="bi bi-check-circle-fill"></i>
            <span>${item}</span>
        `;

        learningGrid.appendChild(learningCard);
    });
}


// ----------------------------------------
// COURSE UNITS
// ----------------------------------------

const unitContainer = document.getElementById("unitContainer");

if (unitContainer) {

    unitContainer.innerHTML = "";

    course.unitsList.forEach(function (unitName, index) {

        const unitNumber = index + 1;

        const isFree = unitNumber <= 3;

        const unitCard = document.createElement("div");

        unitCard.className = "unit-card";

        unitCard.innerHTML = `

            <div class="unit-number">
                ${unitNumber}
            </div>

            <div class="unit-info">

                <h4>
                    Unit ${unitNumber}: ${unitName}
                </h4>

                <p>
                    ${isFree
                        ? "Start learning this unit for free."
                        : "Premium unit - upgrade to unlock."
                    }
                </p>

            </div>

            <div class="unit-status ${isFree ? "free" : "premium"}">

                <i class="bi ${
                    isFree
                        ? "bi-play-circle-fill"
                        : "bi-lock-fill"
                }"></i>

                ${
                    isFree
                        ? "FREE"
                        : "PREMIUM"
                }

            </div>
        `;


        // ----------------------------------------
        // UNIT CLICK
        // ----------------------------------------

        unitCard.addEventListener("click", function () {

            if (isFree) {

                window.location.href =
                    "learning.html?course=" +
                    courseName +
                    "&unit=" +
                    unitNumber;

            } else {

                openPremiumModal();

            }

        });


        unitContainer.appendChild(unitCard);
    });
}


// ----------------------------------------
// START LEARNING BUTTON
// ----------------------------------------

const startLearningBtn =
    document.getElementById("startLearningBtn");

if (startLearningBtn) {

    startLearningBtn.addEventListener("click", function () {

        window.location.href =
            "learning.html?course=" +
            courseName +
            "&unit=1";

    });
}


// ----------------------------------------
// PREMIUM MODAL
// ----------------------------------------

const premiumModal =
    document.getElementById("premiumModal");

const closePremiumModal =
    document.getElementById("closePremiumModal");


// Open Modal
function openPremiumModal() {

    if (premiumModal) {

        premiumModal.classList.add("show");

        document.body.style.overflow = "hidden";
    }
}


// Close Modal
if (closePremiumModal) {

    closePremiumModal.addEventListener("click", function () {

        premiumModal.classList.remove("show");

        document.body.style.overflow = "";

    });
}


// Close Modal when clicking outside
if (premiumModal) {

    premiumModal.addEventListener("click", function (event) {

        if (event.target === premiumModal) {

            premiumModal.classList.remove("show");

            document.body.style.overflow = "";

        }

    });
}


// ----------------------------------------
// PREMIUM UPGRADE BUTTON
// ----------------------------------------

const upgradeBtn =
    document.querySelector(".upgrade-btn");

if (upgradeBtn) {

    upgradeBtn.addEventListener("click", function () {

        alert(
            "Premium course upgrade feature will be available soon! 🚀"
        );

    });
}


// ----------------------------------------
// SIDEBAR COURSE NAME
// ----------------------------------------

const sidebarCourse =
    document.getElementById("sidebarCourse");

if (sidebarCourse) {

    sidebarCourse.textContent = course.title;

}


// ----------------------------------------
// SIDEBAR PROGRESS
// ----------------------------------------

const progressBar =
    document.querySelector(".progress-bar");

if (progressBar) {

    progressBar.style.width = "0%";

}


// ----------------------------------------
// NAVBAR SCROLL EFFECT
// ----------------------------------------

window.addEventListener("scroll", function () {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// ----------------------------------------
// CONSOLE MESSAGE
// ----------------------------------------

console.log(
    "LearnStack Course Details Loaded 🚀",
    course.title
);


