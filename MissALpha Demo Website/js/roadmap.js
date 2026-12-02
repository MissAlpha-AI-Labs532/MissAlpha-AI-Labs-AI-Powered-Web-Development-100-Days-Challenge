/* =========================================
   LEARNSTACK - CAREER ROADMAP
========================================= */


/* =========================================
   ROADMAP DATA
========================================= */

const roadmaps = {

    /* ================= FRONTEND ================= */

    frontend: {

        category: "FRONTEND DEVELOPMENT",

        title: "Frontend Developer",

        description:
            "Build modern and responsive websites by learning frontend technologies step by step.",

        icon: "bi-window-stack",

        steps: [

            {
                title: "HTML Fundamentals",
                description:
                    "Learn HTML structure, semantic tags, forms, tables and accessibility."
            },

            {
                title: "CSS & Responsive Design",
                description:
                    "Learn styling, Flexbox, Grid, animations and responsive layouts."
            },

            {
                title: "JavaScript",
                description:
                    "Learn variables, functions, arrays, objects, DOM and events."
            },

            {
                title: "Advanced JavaScript",
                description:
                    "Learn ES6+, async JavaScript, promises, fetch API and localStorage."
            },

            {
                title: "Bootstrap",
                description:
                    "Build responsive interfaces quickly using Bootstrap components and utilities."
            },

            {
                title: "Git & GitHub",
                description:
                    "Learn version control, repositories, branches, commits and deployment."
            },

            {
                title: "Build Real Projects",
                description:
                    "Create portfolio websites, calculators, dashboards and API projects."
            },

            {
                title: "Interview & Job Ready",
                description:
                    "Prepare your resume, portfolio, interview questions and apply for jobs."
            }

        ]

    },


    /* ================= BACKEND ================= */

    backend: {

        category: "BACKEND DEVELOPMENT",

        title: "Backend Developer",

        description:
            "Learn how servers, APIs, databases and backend applications work together.",

        icon: "bi-server",

        steps: [

            {
                title: "Programming Fundamentals",
                description:
                    "Build strong programming and problem-solving fundamentals."
            },

            {
                title: "Node.js",
                description:
                    "Learn Node.js, modules, npm, file system and server-side JavaScript."
            },

            {
                title: "Express.js",
                description:
                    "Create backend servers, routes, middleware and REST APIs."
            },

            {
                title: "REST APIs",
                description:
                    "Learn GET, POST, PUT, PATCH and DELETE operations."
            },

            {
                title: "Database",
                description:
                    "Learn databases, CRUD operations, relationships and data management."
            },

            {
                title: "Authentication",
                description:
                    "Understand login, registration, authentication and authorization."
            },

            {
                title: "Backend Projects",
                description:
                    "Build real-world APIs and full backend applications."
            },

            {
                title: "Deployment & Jobs",
                description:
                    "Deploy your backend projects and prepare for backend interviews."
            }

        ]

    },


    /* ================= FULL STACK ================= */

    fullstack: {

        category: "FULL STACK DEVELOPMENT",

        title: "Full Stack Developer",

        description:
            "Master frontend and backend development and learn how complete web applications are built.",

        icon: "bi-stack",

        steps: [

            {
                title: "HTML & CSS",
                description:
                    "Build the foundation of modern websites using HTML and CSS."
            },

            {
                title: "JavaScript",
                description:
                    "Learn programming logic, DOM, events and modern JavaScript."
            },

            {
                title: "Frontend Development",
                description:
                    "Build responsive and interactive frontend applications."
            },

            {
                title: "React / Frontend Framework",
                description:
                    "Learn components, state, props, hooks and application structure."
            },

            {
                title: "Node.js & Express",
                description:
                    "Build servers and REST APIs using Node.js and Express."
            },

            {
                title: "Database",
                description:
                    "Learn how to store, retrieve and manage application data."
            },

            {
                title: "Full Stack Projects",
                description:
                    "Connect frontend, backend and database into complete applications."
            },

            {
                title: "Git & Deployment",
                description:
                    "Use GitHub and deployment platforms to publish your applications."
            },

            {
                title: "Portfolio",
                description:
                    "Create a professional portfolio showcasing your best projects."
            },

            {
                title: "Interview & Job Ready",
                description:
                    "Prepare for technical interviews and start applying for developer jobs."
            }

        ]

    },


    /* ================= AI ================= */

    ai: {

        category: "ARTIFICIAL INTELLIGENCE",

        title: "AI Developer",

        description:
            "Build a strong foundation in programming, data and artificial intelligence.",

        icon: "bi-robot",

        steps: [

            {
                title: "Python Fundamentals",
                description:
                    "Learn Python syntax, variables, functions, collections and OOP."
            },

            {
                title: "Mathematics Basics",
                description:
                    "Understand the basic mathematics required for AI and machine learning."
            },

            {
                title: "Data Handling",
                description:
                    "Learn how to work with datasets and prepare data for analysis."
            },

            {
                title: "Machine Learning",
                description:
                    "Understand supervised, unsupervised and basic machine learning concepts."
            },

            {
                title: "Model Training",
                description:
                    "Learn how models are trained, evaluated and improved."
            },

            {
                title: "Deep Learning",
                description:
                    "Explore neural networks and deep learning fundamentals."
            },

            {
                title: "AI Projects",
                description:
                    "Build practical AI projects to demonstrate your skills."
            },

            {
                title: "AI Interview & Career",
                description:
                    "Prepare your AI portfolio, resume and technical interview skills."
            }

        ]

    },


    /* ================= DATA ================= */

    data: {

        category: "DATA & ANALYTICS",

        title: "Data Analyst",

        description:
            "Learn how to collect, clean, analyze and visualize data to generate useful insights.",

        icon: "bi-bar-chart-line",

        steps: [

            {
                title: "Excel Fundamentals",
                description:
                    "Learn formulas, functions, tables, sorting and filtering."
            },

            {
                title: "Advanced Excel",
                description:
                    "Learn Pivot Tables, charts, lookups and data analysis techniques."
            },

            {
                title: "SQL",
                description:
                    "Learn databases, queries, joins, filtering and aggregation."
            },

            {
                title: "Python for Data",
                description:
                    "Use Python to work with and analyze datasets."
            },

            {
                title: "Data Cleaning",
                description:
                    "Learn how to clean, transform and prepare raw data."
            },

            {
                title: "Data Visualization",
                description:
                    "Create charts, dashboards and meaningful visual reports."
            },

            {
                title: "Analytics Projects",
                description:
                    "Work on practical datasets and create portfolio projects."
            },

            {
                title: "Interview & Job Ready",
                description:
                    "Prepare your resume, portfolio and data analyst interviews."
            }

        ]

    },


    /* ================= CYBER ================= */

    cyber: {

        category: "CYBERSECURITY",

        title: "Cybersecurity",

        description:
            "Build cybersecurity fundamentals and understand how systems and networks are protected.",

        icon: "bi-shield-lock",

        steps: [

            {
                title: "Computer Fundamentals",
                description:
                    "Understand operating systems, hardware and basic computer concepts."
            },

            {
                title: "Networking",
                description:
                    "Learn IP addresses, protocols, ports, DNS and network fundamentals."
            },

            {
                title: "Linux",
                description:
                    "Learn Linux commands, permissions, processes and system basics."
            },

            {
                title: "Security Fundamentals",
                description:
                    "Understand threats, vulnerabilities, authentication and security principles."
            },

            {
                title: "Web Security",
                description:
                    "Learn common web security concepts and secure development practices."
            },

            {
                title: "Security Tools",
                description:
                    "Become familiar with security monitoring and analysis tools."
            },

            {
                title: "Security Projects",
                description:
                    "Practice security concepts through safe and authorized projects."
            },

            {
                title: "Cybersecurity Career",
                description:
                    "Prepare your resume, portfolio and cybersecurity interviews."
            }

        ]

    },


    /* ================= CLOUD ================= */

    cloud: {

        category: "CLOUD & DEVOPS",

        title: "Cloud & DevOps",

        description:
            "Learn infrastructure, automation, deployment and modern cloud development practices.",

        icon: "bi-cloud-check",

        steps: [

            {
                title: "Linux Fundamentals",
                description:
                    "Learn Linux commands, files, permissions and processes."
            },

            {
                title: "Git & GitHub",
                description:
                    "Learn version control and collaborative development workflows."
            },

            {
                title: "Networking Basics",
                description:
                    "Understand servers, IP addresses, ports and networking concepts."
            },

            {
                title: "Docker",
                description:
                    "Learn containers and how applications are packaged and deployed."
            },

            {
                title: "CI/CD",
                description:
                    "Understand automated testing, building and deployment pipelines."
            },

            {
                title: "Cloud Fundamentals",
                description:
                    "Learn cloud computing concepts, services and infrastructure."
            },

            {
                title: "Deployment Projects",
                description:
                    "Deploy applications and practice real-world DevOps workflows."
            },

            {
                title: "Cloud & DevOps Career",
                description:
                    "Prepare your portfolio, resume and technical interviews."
            }

        ]

    },


    /* ================= PROGRAMMING ================= */

    programming: {

        category: "PROGRAMMING",

        title: "Programming Developer",

        description:
            "Build strong programming fundamentals and problem-solving skills.",

        icon: "bi-code-slash",

        steps: [

            {
                title: "Programming Basics",
                description:
                    "Understand variables, data types, operators and basic logic."
            },

            {
                title: "C Programming",
                description:
                    "Learn C fundamentals, functions, arrays and pointers."
            },

            {
                title: "Java",
                description:
                    "Learn Java syntax, OOP concepts and application development."
            },

            {
                title: "Python",
                description:
                    "Learn Python programming and build practical applications."
            },

            {
                title: "Data Structures",
                description:
                    "Learn arrays, linked lists, stacks, queues, trees and more."
            },

            {
                title: "Algorithms",
                description:
                    "Learn searching, sorting and problem-solving techniques."
            },

            {
                title: "Coding Practice",
                description:
                    "Solve programming problems and improve logical thinking."
            },

            {
                title: "Programming Interviews",
                description:
                    "Prepare coding questions and technical interviews."
            }

        ]

    },


    /* ================= CAREER ================= */

    career: {

        category: "CAREER & PLACEMENT",

        title: "Career & Placement",

        description:
            "Follow a complete job preparation journey from resume building to interviews.",

        icon: "bi-briefcase",

        steps: [

            {
                title: "Choose Your Career",
                description:
                    "Understand your interests and choose a suitable technology career."
            },

            {
                title: "Build Technical Skills",
                description:
                    "Learn the core technologies required for your target role."
            },

            {
                title: "Build Projects",
                description:
                    "Create practical projects that demonstrate your skills."
            },

            {
                title: "Create Resume",
                description:
                    "Build a clean and professional developer resume."
            },

            {
                title: "Build Portfolio",
                description:
                    "Showcase your projects, skills and achievements online."
            },

            {
                title: "Interview Preparation",
                description:
                    "Practice technical, HR and behavioral interview questions."
            },

            {
                title: "Apply for Jobs",
                description:
                    "Apply through job platforms, company websites and professional networks."
            }

        ]

    }

};


/* =========================================
   DOM ELEMENTS
========================================= */

const roadmapModal =
    document.getElementById("roadmapModal");

const modalIcon =
    document.getElementById("modalIcon");

const modalCategory =
    document.getElementById("modalCategory");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const roadmapSteps =
    document.getElementById("roadmapSteps");


/* =========================================
   OPEN ROADMAP
========================================= */

function openRoadmap(roadmapName) {

    const roadmap =
        roadmaps[roadmapName];


    if (!roadmap) {

        console.error(
            "Roadmap not found:",
            roadmapName
        );

        return;

    }


    /* ================= HEADER ================= */

    modalIcon.innerHTML =
        `<i class="bi ${roadmap.icon}"></i>`;


    modalCategory.textContent =
        roadmap.category;


    modalTitle.textContent =
        roadmap.title;


    modalDescription.textContent =
        roadmap.description;


    /* ================= STEPS ================= */

    roadmapSteps.innerHTML = "";


    roadmap.steps.forEach(
        function (step, index) {

            const stepElement =
                document.createElement("div");


            stepElement.className =
                "roadmap-step";


            stepElement.innerHTML = `

                <div class="step-number">
                    ${index + 1}
                </div>

                <div class="step-content">

                    <h4>
                        ${step.title}
                    </h4>

                    <p>
                        ${step.description}
                    </p>

                </div>

            `;


            roadmapSteps.appendChild(
                stepElement
            );

        }
    );


    /* ================= SHOW MODAL ================= */

    roadmapModal.classList.add("show");


    /* Prevent page scrolling */

    document.body.style.overflow = "hidden";

}


/* =========================================
   CLOSE ROADMAP
========================================= */

function closeRoadmap() {

    roadmapModal.classList.remove("show");


    document.body.style.overflow = "";

}


/* =========================================
   CLICK OUTSIDE MODAL
========================================= */

roadmapModal.addEventListener(
    "click",
    function (event) {

        if (event.target === roadmapModal) {

            closeRoadmap();

        }

    }
);


/* =========================================
   ESC KEY
========================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeRoadmap();

        }

    }
);


/* =========================================
   NAVBAR SCROLL
========================================= */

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

        } else {

            navbar.classList.remove("scrolled");

        }

    }
);


/* =========================================
   PAGE LOAD
========================================= */

console.log(
    "LearnStack Roadmap JS Loaded Successfully 🚀"
);