// ========================================
// LEARNSTACK LEARNING JS
// DYNAMIC LESSONS
// ========================================


// ----------------------------------------
// LESSON DATA
// ----------------------------------------

const lessons = {

    // ====================================
    // HTML
    // ====================================

    html: {

        title: "HTML Fundamentals",

        units: {

            1: {
                title: "Introduction to HTML",
                subtitle: "Learn the basic structure of a web page.",

                content: `
                    <h3>What is HTML?</h3>

                    <p>
                        HTML stands for HyperText Markup Language.
                        It is used to create the structure of web pages.
                    </p>

                    <p>
                        HTML uses different elements or tags to define
                        headings, paragraphs, images, links, buttons and other
                        content on a webpage.
                    </p>

                    <h3>Basic HTML Structure</h3>

                    <p>
                        Every HTML document normally contains HTML, head and
                        body sections.
                    </p>
                `,

                code: `<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>

<body>

    <h1>Hello LearnStack</h1>

    <p>Welcome to my website.</p>

</body>
</html>`
            },


            2: {
                title: "HTML Elements & Attributes",
                subtitle: "Understand HTML tags, elements and attributes.",

                content: `
                    <h3>HTML Elements</h3>

                    <p>
                        HTML elements are used to define the different parts
                        of a webpage.
                    </p>

                    <p>
                        Examples include heading, paragraph, image, link and
                        button elements.
                    </p>

                    <h3>HTML Attributes</h3>

                    <p>
                        Attributes provide additional information about an
                        HTML element.
                    </p>
                `,

                code: `<a href="https://example.com">
    Visit Website
</a>

<img
    src="image.jpg"
    alt="Example Image"
>`
            },


            3: {
                title: "Links, Images & Multimedia",
                subtitle: "Learn how to add links and media to webpages.",

                content: `
                    <h3>HTML Links</h3>

                    <p>
                        The anchor tag is used to create links between pages
                        or websites.
                    </p>

                    <h3>HTML Images</h3>

                    <p>
                        The image tag is used to display images on a webpage.
                    </p>

                    <h3>Multimedia</h3>

                    <p>
                        HTML also supports audio and video content.
                    </p>
                `,

                code: `<a href="about.html">
    About Us
</a>

<img
    src="photo.jpg"
    alt="My Photo"
    width="300"
>

<video controls width="400">
    <source src="video.mp4">
</video>`
            }

        }
    },


    // ====================================
    // CSS
    // ====================================

    css: {

        title: "CSS Mastery",

        units: {

            1: {
                title: "Introduction to CSS",
                subtitle: "Learn how CSS is used to style websites.",

                content: `
                    <h3>What is CSS?</h3>

                    <p>
                        CSS stands for Cascading Style Sheets.
                        It is used to style and design HTML webpages.
                    </p>

                    <p>
                        CSS can control colors, fonts, spacing, layouts,
                        borders, animations and responsive designs.
                    </p>
                `,

                code: `h1 {
    color: blue;
    font-size: 40px;
}

p {
    color: gray;
}`
            },


            2: {
                title: "Selectors & Properties",
                subtitle: "Learn how CSS selectors work.",

                content: `
                    <h3>CSS Selectors</h3>

                    <p>
                        Selectors are used to target HTML elements that we
                        want to style.
                    </p>

                    <p>
                        Common selectors include element, class and ID
                        selectors.
                    </p>
                `,

                code: `p {
    color: red;
}

.title {
    font-size: 30px;
}

#heading {
    color: green;
}`
            },


            3: {
                title: "Colors, Fonts & Text",
                subtitle: "Learn how to style text and colors.",

                content: `
                    <h3>CSS Colors</h3>

                    <p>
                        CSS allows us to use names, HEX, RGB and other color
                        formats.
                    </p>

                    <h3>Fonts</h3>

                    <p>
                        Font properties control the appearance of text.
                    </p>
                `,

                code: `body {
    background-color: #050b16;
}

h1 {
    color: white;
    font-size: 40px;
}

p {
    font-family: Arial;
    line-height: 1.6;
}`
            }

        }
    },


    // ====================================
    // JAVASCRIPT
    // ====================================

    javascript: {

        title: "JavaScript Complete Course",

        units: {

            1: {
                title: "Introduction to JavaScript",
                subtitle: "Learn the basics of JavaScript.",

                content: `
                    <h3>What is JavaScript?</h3>

                    <p>
                        JavaScript is a programming language used to make
                        websites interactive and dynamic.
                    </p>

                    <p>
                        It can be used to handle user actions, manipulate
                        webpages, validate forms and work with APIs.
                    </p>
                `,

                code: `console.log("Hello LearnStack");

alert("Welcome to JavaScript");`
            },


            2: {
                title: "Variables & Data Types",
                subtitle: "Learn variables and common JavaScript data types.",

                content: `
                    <h3>Variables</h3>

                    <p>
                        Variables are used to store data in a program.
                    </p>

                    <p>
                        JavaScript provides let, const and var for declaring
                        variables.
                    </p>

                    <h3>Data Types</h3>

                    <p>
                        Common data types include String, Number, Boolean,
                        Object and Array.
                    </p>
                `,

                code: `let name = "Manu";

const age = 22;

let isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);`
            },


            3: {
                title: "Operators & Conditions",
                subtitle: "Learn operators and conditional statements.",

                content: `
                    <h3>Operators</h3>

                    <p>
                        Operators are used to perform calculations and
                        comparisons.
                    </p>

                    <h3>Conditions</h3>

                    <p>
                        Conditional statements allow a program to make
                        decisions.
                    </p>
                `,

                code: `let age = 20;

if (age >= 18) {
    console.log("You are eligible");
} else {
    console.log("You are not eligible");
}`
            }

        }
    },


    // ====================================
    // PYTHON
    // ====================================

    python: {

        title: "Python Programming",

        units: {

            1: {
                title: "Introduction to Python",
                subtitle: "Learn the basics of Python programming.",

                content: `
                    <h3>What is Python?</h3>

                    <p>
                        Python is a high-level programming language known for
                        its simple and readable syntax.
                    </p>

                    <p>
                        Python is commonly used in web development,
                        automation, data analysis and Artificial Intelligence.
                    </p>
                `,

                code: `print("Hello LearnStack")

name = "Manu"

print(name)`
            },


            2: {
                title: "Variables & Data Types",
                subtitle: "Learn variables and basic Python data types.",

                content: `
                    <h3>Variables</h3>

                    <p>
                        Variables are used to store values in Python.
                    </p>

                    <p>
                        Python automatically determines the data type of
                        a variable.
                    </p>
                `,

                code: `name = "Manu"

age = 22

height = 5.8

is_student = True

print(name)
print(age)
print(height)
print(is_student)`
            },


            3: {
                title: "Conditions & Loops",
                subtitle: "Learn decision making and loops in Python.",

                content: `
                    <h3>Conditional Statements</h3>

                    <p>
                        if, elif and else are used to make decisions in
                        Python.
                    </p>

                    <h3>Loops</h3>

                    <p>
                        Loops allow us to execute a block of code repeatedly.
                    </p>
                `,

                code: `age = 20

if age >= 18:
    print("Adult")
else:
    print("Minor")

for i in range(5):
    print(i)`
            }

        }
    },


    // ====================================
    // AI
    // ====================================

    ai: {

        title: "Artificial Intelligence",

        units: {

            1: {
                title: "Introduction to AI",
                subtitle: "Understand the basics of Artificial Intelligence.",

                content: `
                    <h3>What is Artificial Intelligence?</h3>

                    <p>
                        Artificial Intelligence is a field of computer
                        science focused on creating systems that can perform
                        tasks that normally require human intelligence.
                    </p>

                    <p>
                        AI can be used in recommendation systems,
                        chatbots, computer vision and many other applications.
                    </p>
                `,

                code: `const ai = {
    name: "Artificial Intelligence",
    purpose: "Perform intelligent tasks"
};

console.log(ai);`
            },


            2: {
                title: "AI & Machine Learning",
                subtitle: "Understand the relationship between AI and ML.",

                content: `
                    <h3>Machine Learning</h3>

                    <p>
                        Machine Learning is a part of Artificial Intelligence
                        where systems learn patterns from data.
                    </p>

                    <p>
                        ML can be used for prediction, classification and
                        recommendation.
                    </p>
                `,

                code: `const data = [
    10,
    20,
    30,
    40
];

const average =
    data.reduce((a, b) => a + b, 0) / data.length;

console.log(average);`
            },


            3: {
                title: "AI Algorithms",
                subtitle: "Learn the basic idea behind AI algorithms.",

                content: `
                    <h3>AI Algorithms</h3>

                    <p>
                        Algorithms are step-by-step procedures used to solve
                        problems.
                    </p>

                    <p>
                        AI systems use different algorithms depending on the
                        problem and type of data.
                    </p>
                `,

                code: `function predict(value) {

    if (value > 50) {
        return "High";
    }

    return "Low";
}

console.log(predict(70));`
            }

        }
    },


    // ====================================
    // CYBERSECURITY
    // ====================================

    cybersecurity: {

        title: "Cybersecurity Fundamentals",

        units: {

            1: {
                title: "Introduction to Cybersecurity",
                subtitle: "Learn the fundamentals of cybersecurity.",

                content: `
                    <h3>What is Cybersecurity?</h3>

                    <p>
                        Cybersecurity focuses on protecting computers,
                        networks, applications and data from unauthorized
                        access and attacks.
                    </p>

                    <p>
                        Security is important for both individuals and
                        organizations.
                    </p>
                `,

                code: `const security = {
    confidentiality: true,
    integrity: true,
    availability: true
};

console.log(security);`
            },


            2: {
                title: "Cyber Threats",
                subtitle: "Understand common cybersecurity threats.",

                content: `
                    <h3>Cyber Threats</h3>

                    <p>
                        A cyber threat is a potential danger that can affect
                        a computer system, network or data.
                    </p>

                    <p>
                        Common examples include phishing, malware and
                        unauthorized access.
                    </p>
                `,

                code: `const threats = [
    "Phishing",
    "Malware",
    "Unauthorized Access"
];

console.log(threats);`
            },


            3: {
                title: "Network Security",
                subtitle: "Learn the basic idea of securing networks.",

                content: `
                    <h3>Network Security</h3>

                    <p>
                        Network security involves protecting networks and
                        the data transmitted through them.
                    </p>

                    <p>
                        Firewalls, authentication and encryption are commonly
                        used as security measures.
                    </p>
                `,

                code: `const firewall = {
    status: "Active",
    protection: true
};

console.log(firewall);`
            }

        }
    },


    // ====================================
    // DATA ANALYTICS
    // ====================================

    data: {

        title: "Data Analytics",

        units: {

            1: {
                title: "Introduction to Data Analytics",
                subtitle: "Learn what data analytics means.",

                content: `
                    <h3>What is Data Analytics?</h3>

                    <p>
                        Data analytics is the process of examining data to
                        find useful information and patterns.
                    </p>

                    <p>
                        Businesses use analytics to make better decisions.
                    </p>
                `,

                code: `const sales = [
    100,
    200,
    300,
    400
];

const total =
    sales.reduce((a, b) => a + b, 0);

console.log(total);`
            },


            2: {
                title: "Data Collection",
                subtitle: "Learn how data is collected.",

                content: `
                    <h3>Data Collection</h3>

                    <p>
                        Data can be collected from websites, applications,
                        databases, surveys and many other sources.
                    </p>

                    <p>
                        Good quality data is important for meaningful
                        analysis.
                    </p>
                `,

                code: `const students = [
    {
        name: "Manu",
        marks: 85
    },
    {
        name: "Rahul",
        marks: 78
    }
];

console.log(students);`
            },


            3: {
                title: "Data Cleaning",
                subtitle: "Understand the importance of clean data.",

                content: `
                    <h3>Data Cleaning</h3>

                    <p>
                        Data cleaning means finding and correcting
                        incomplete, incorrect or duplicate data.
                    </p>

                    <p>
                        Clean data helps produce more reliable results.
                    </p>
                `,

                code: `const data = [
    10,
    20,
    null,
    30,
    40
];

const cleanData =
    data.filter(value => value !== null);

console.log(cleanData);`
            }

        }
    },


    // ====================================
    // CLOUD & DEVOPS
    // ====================================

    cloud: {

        title: "Cloud & DevOps",

        units: {

            1: {
                title: "Introduction to Cloud",
                subtitle: "Understand the basics of cloud computing.",

                content: `
                    <h3>What is Cloud Computing?</h3>

                    <p>
                        Cloud computing allows users to access computing
                        resources such as servers, storage and applications
                        over the internet.
                    </p>

                    <p>
                        Cloud services can help organizations scale their
                        applications efficiently.
                    </p>
                `,

                code: `const cloud = {
    storage: true,
    computing: true,
    networking: true
};

console.log(cloud);`
            },


            2: {
                title: "Cloud Computing",
                subtitle: "Learn the basic cloud service concepts.",

                content: `
                    <h3>Cloud Services</h3>

                    <p>
                        Cloud providers offer different services for
                        computing, storage, databases and networking.
                    </p>
                `,

                code: `const service = {
    type: "Cloud",
    availability: "Online"
};

console.log(service);`
            },


            3: {
                title: "Linux Fundamentals",
                subtitle: "Learn the basic idea of Linux.",

                content: `
                    <h3>What is Linux?</h3>

                    <p>
                        Linux is an open-source operating system widely used
                        on servers and development environments.
                    </p>

                    <p>
                        Developers commonly use the command line to interact
                        with Linux systems.
                    </p>
                `,

                code: `pwd

ls

cd project

mkdir new-folder`
            }

        }
    },


    // ====================================
    // CAREER
    // ====================================

    career: {

        title: "Career & Placement",

        units: {

            1: {
                title: "Career Planning",
                subtitle: "Learn how to plan your technology career.",

                content: `
                    <h3>Career Planning</h3>

                    <p>
                        Career planning helps you identify your goals,
                        required skills and the steps needed to achieve them.
                    </p>

                    <p>
                        A clear roadmap can make your learning journey more
                        focused.
                    </p>
                `,

                code: `const careerGoal = {
    role: "Frontend Developer",
    skills: [
        "HTML",
        "CSS",
        "JavaScript"
    ]
};

console.log(careerGoal);`
            },


            2: {
                title: "Resume Building",
                subtitle: "Learn the basics of creating a strong resume.",

                content: `
                    <h3>Resume</h3>

                    <p>
                        A resume presents your education, skills, projects,
                        experience and achievements to employers.
                    </p>

                    <p>
                        Keep your resume clear, relevant and easy to read.
                    </p>
                `,

                code: `const resume = {
    skills: [
        "HTML",
        "CSS",
        "JavaScript"
    ],

    projects: 3
};

console.log(resume);`
            },


            3: {
                title: "LinkedIn Profile",
                subtitle: "Learn how to create a professional online profile.",

                content: `
                    <h3>LinkedIn Profile</h3>

                    <p>
                        A professional LinkedIn profile can help recruiters
                        discover your skills and experience.
                    </p>

                    <p>
                        Keep your headline, About section, skills and
                        projects updated.
                    </p>
                `,

                code: `const profile = {
    headline: "Frontend Developer",
    skills: [
        "HTML",
        "CSS",
        "JavaScript"
    ]
};

console.log(profile);`
            }

        }
    }

};


// ----------------------------------------
// GET URL PARAMETERS
// ----------------------------------------

const urlParams =
    new URLSearchParams(window.location.search);

const courseName =
    urlParams.get("course") || "javascript";

let currentUnit =
    parseInt(urlParams.get("unit")) || 1;


// ----------------------------------------
// GET COURSE
// ----------------------------------------

const course =
    lessons[courseName] || lessons.javascript;


// ----------------------------------------
// GET CURRENT LESSON
// ----------------------------------------

const lesson =
    course.units[currentUnit];


// ----------------------------------------
// CHECK LESSON
// ----------------------------------------

if (!lesson) {

    window.location.href =
        "learning.html?course=" +
        courseName +
        "&unit=1";

}


// ----------------------------------------
// PAGE ELEMENTS
// ----------------------------------------

const lessonCategory =
    document.getElementById("lessonCategory");

const lessonTitle =
    document.getElementById("lessonTitle");

const lessonSubtitle =
    document.getElementById("lessonSubtitle");

const unitNumber =
    document.getElementById("unitNumber");

const lessonContent =
    document.getElementById("lessonContent");

const codeExample =
    document.getElementById("codeExample");

const progressText =
    document.getElementById("progressText");

const lessonProgress =
    document.getElementById("lessonProgress");

const sidebarCourse =
    document.getElementById("sidebarCourse");

const sidebarUnits =
    document.getElementById("sidebarUnits");


// ----------------------------------------
// SET LESSON INFORMATION
// ----------------------------------------

if (lessonCategory) {

    lessonCategory.textContent =
        course.title;

}

if (lessonTitle) {

    lessonTitle.textContent =
        lesson.title;

}

if (lessonSubtitle) {

    lessonSubtitle.textContent =
        lesson.subtitle;

}

if (unitNumber) {

    unitNumber.textContent =
        "Unit " + currentUnit;

}

if (lessonContent) {

    lessonContent.innerHTML =
        lesson.content;

}

if (codeExample) {

    codeExample.textContent =
        lesson.code;

}

if (sidebarCourse) {

    sidebarCourse.textContent =
        course.title;

}


// ----------------------------------------
// PROGRESS
// ----------------------------------------

const totalFreeUnits = 3;

const progress =
    (currentUnit / totalFreeUnits) * 100;

if (progressText) {

    progressText.textContent =
        currentUnit + " / " + totalFreeUnits;

}

if (lessonProgress) {

    lessonProgress.style.width =
        Math.min(progress, 100) + "%";

}


// ----------------------------------------
// CREATE SIDEBAR UNITS
// ----------------------------------------

if (sidebarUnits) {

    sidebarUnits.innerHTML = "";

    for (let i = 1; i <= 10; i++) {

        const unit = document.createElement("div");

        unit.classList.add("sidebar-unit");

        if (i === currentUnit) {

            unit.classList.add("active");

        }

        if (i > 3) {

            unit.classList.add("locked");

            unit.innerHTML = `
                <span>
                    Unit ${i}
                </span>

                <i class="bi bi-lock-fill"></i>
            `;

        } else {

            unit.innerHTML = `
                <span>
                    Unit ${i}
                </span>

                <i class="bi bi-play-circle"></i>
            `;

            unit.addEventListener("click", function () {

                window.location.href =
                    "learning.html?course=" +
                    courseName +
                    "&unit=" +
                    i;

            });

        }

        sidebarUnits.appendChild(unit);

    }

}


// ----------------------------------------
// COPY CODE
// ----------------------------------------

function copyCode() {

    if (!codeExample) return;

    navigator.clipboard.writeText(
        codeExample.textContent
    );

    alert("Code copied successfully! 📋");

}


// ----------------------------------------
// NOTES
// ----------------------------------------

function openNotes() {

    const notesModal =
        document.getElementById("notesModal");

    if (notesModal) {

        notesModal.classList.add("show");

    }

    const notesInput =
        document.getElementById("notesInput");

    const savedNotes =
        localStorage.getItem(
            "notes_" +
            courseName +
            "_" +
            currentUnit
        );

    if (notesInput) {

        notesInput.value =
            savedNotes || "";

    }

}


function saveNotes() {

    const notesInput =
        document.getElementById("notesInput");

    if (!notesInput) return;

    localStorage.setItem(
        "notes_" +
        courseName +
        "_" +
        currentUnit,

        notesInput.value
    );

    alert("Notes saved successfully! 📝");

    const notesModal =
        document.getElementById("notesModal");

    if (notesModal) {

        notesModal.classList.remove("show");

    }

}


// ----------------------------------------
// MARK COMPLETE
// ----------------------------------------

function markComplete() {

    localStorage.setItem(
        "completed_" +
        courseName +
        "_" +
        currentUnit,

        "true"
    );

    alert(
        "Unit completed successfully! 🎉"
    );

}


// ----------------------------------------
// PREVIOUS UNIT
// ----------------------------------------

function previousUnit() {

    if (currentUnit <= 1) {

        alert("You are already on the first unit.");

        return;
    }

    currentUnit--;

    window.location.href =
        "learning.html?course=" +
        courseName +
        "&unit=" +
        currentUnit;

}


// ----------------------------------------
// NEXT UNIT
// ----------------------------------------

function nextUnit() {

    if (currentUnit >= 3) {

        alert(
            "Units 4-10 are Premium 🔒"
        );

        return;
    }

    currentUnit++;

    window.location.href =
        "learning.html?course=" +
        courseName +
        "&unit=" +
        currentUnit;

}


// ----------------------------------------
// NAVBAR SCROLL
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
// PAGE LOADED
// ----------------------------------------

console.log(
    "LearnStack Learning Loaded 🚀",
    course.title,
    "Unit:",
    currentUnit
);