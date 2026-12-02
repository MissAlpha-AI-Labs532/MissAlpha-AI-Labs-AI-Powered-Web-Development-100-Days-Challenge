/* =====================================================
   LEARNSTACK - INTERVIEW PREPARATION
   ===================================================== */

// =====================================================
// INTERVIEW QUESTIONS
// =====================================================

const interviewQuestions = {

    html: [
        {
            question: "What is HTML?",
            answer: "HTML stands for HyperText Markup Language. It is used to create the structure of web pages using elements and tags."
        },
        {
            question: "What is the difference between div and span?",
            answer: "div is a block-level element, while span is an inline element. div is generally used for larger sections and span for small portions of text or inline content."
        },
        {
            question: "What are semantic HTML elements?",
            answer: "Semantic elements clearly describe their meaning and purpose. Examples include header, nav, section, article, main, aside and footer."
        },
        {
            question: "What is the difference between id and class in HTML?",
            answer: "An id uniquely identifies one element, while a class can be used on multiple elements. CSS and JavaScript can use both to target elements."
        },
        {
            question: "What is the purpose of the alt attribute in an image?",
            answer: "The alt attribute provides alternative text for an image. It is useful for accessibility and is also displayed if the image cannot load."
        }
    ],

    css: [
        {
            question: "What is CSS?",
            answer: "CSS stands for Cascading Style Sheets. It is used to style and design HTML elements, including colors, spacing, layouts, fonts and animations."
        },
        {
            question: "What is the difference between class and id selectors?",
            answer: "A class selector can be reused on multiple elements and starts with a dot, while an id should normally be unique and starts with a hash symbol."
        },
        {
            question: "What is Flexbox?",
            answer: "Flexbox is a CSS layout system used to arrange elements in rows or columns and easily control alignment, spacing and positioning."
        },
        {
            question: "What is CSS Grid?",
            answer: "CSS Grid is a two-dimensional layout system that allows developers to create layouts using rows and columns."
        },
        {
            question: "What is responsive web design?",
            answer: "Responsive web design means creating websites that automatically adjust their layout and size according to different screen sizes such as mobile, tablet and desktop."
        }
    ],

    javascript: [
        {
            question: "What is JavaScript?",
            answer: "JavaScript is a programming language mainly used to add logic, interactivity and dynamic behavior to web pages."
        },
        {
            question: "What is the difference between let, const and var?",
            answer: "var has function scope, while let and const have block scope. A let variable can be reassigned, but a const variable cannot be reassigned after initialization."
        },
        {
            question: "What is an array in JavaScript?",
            answer: "An array is a data structure used to store multiple values in a single variable. For example: const fruits = ['Apple', 'Mango', 'Banana'];"
        },
        {
            question: "What is a function in JavaScript?",
            answer: "A function is a reusable block of code designed to perform a specific task. It can accept parameters and return a value."
        },
        {
            question: "What is DOM?",
            answer: "DOM stands for Document Object Model. It represents an HTML document as a tree of objects, allowing JavaScript to access and modify HTML elements."
        }
    ],

    react: [
        {
            question: "What is React?",
            answer: "React is a JavaScript library used to build user interfaces, especially single-page applications."
        },
        {
            question: "What is a component in React?",
            answer: "A component is a reusable piece of UI. React applications are usually built by combining multiple components."
        },
        {
            question: "What is useState in React?",
            answer: "useState is a React Hook used to create and manage state inside a functional component."
        },
        {
            question: "What is useEffect in React?",
            answer: "useEffect is a React Hook used to perform side effects such as API calls, timers and event listeners."
        },
        {
            question: "What are props in React?",
            answer: "Props are properties passed from a parent component to a child component. They are mainly used to send data between components."
        }
    ],

    python: [
        {
            question: "What is Python?",
            answer: "Python is a high-level, interpreted programming language known for its simple syntax and wide range of applications."
        },
        {
            question: "What is a list in Python?",
            answer: "A list is an ordered and mutable collection that can store multiple values. Example: fruits = ['Apple', 'Mango', 'Banana']."
        },
        {
            question: "What is a function in Python?",
            answer: "A function is a reusable block of code created to perform a particular task. It can accept arguments and return values."
        },
        {
            question: "What is the difference between list and tuple?",
            answer: "A list is mutable, meaning its values can be changed. A tuple is immutable, meaning its values cannot normally be changed after creation."
        },
        {
            question: "What is indentation in Python?",
            answer: "Indentation means the spaces at the beginning of a line. Python uses indentation to define blocks of code instead of curly brackets."
        }
    ],

    database: [
        {
            question: "What is a database?",
            answer: "A database is an organized collection of data that can be stored, managed and retrieved efficiently."
        },
        {
            question: "What is SQL?",
            answer: "SQL stands for Structured Query Language. It is used to create, read, update and delete data in relational databases."
        },
        {
            question: "What is a primary key?",
            answer: "A primary key is a column or combination of columns that uniquely identifies each record in a table."
        },
        {
            question: "What is a foreign key?",
            answer: "A foreign key is a column that creates a relationship between two tables by referring to the primary key of another table."
        },
        {
            question: "What is the difference between SQL and NoSQL?",
            answer: "SQL databases generally use structured tables and relationships, while NoSQL databases can use flexible structures such as documents, key-value pairs or graphs."
        }
    ]
};


// =====================================================
// DOM ELEMENTS
// =====================================================

const categoryButtons =
    document.querySelectorAll(".interview-category");

const interviewCategory =
    document.getElementById("interviewCategory");

const currentQuestion =
    document.getElementById("currentQuestion");

const totalQuestions =
    document.getElementById("totalQuestions");

const interviewProgressBar =
    document.getElementById("interviewProgressBar");

const questionText =
    document.getElementById("questionText");

const answerContainer =
    document.getElementById("answerContainer");

const answerText =
    document.getElementById("answerText");

const showAnswerBtn =
    document.getElementById("showAnswerBtn");

const nextInterviewBtn =
    document.getElementById("nextInterviewBtn");

const interviewContainer =
    document.getElementById("interviewContainer");

const interviewResult =
    document.getElementById("interviewResult");

const completedQuestions =
    document.getElementById("completedQuestions");

const resultMessage =
    document.getElementById("resultMessage");

const restartInterviewBtn =
    document.getElementById("restartInterviewBtn");


// =====================================================
// VARIABLES
// =====================================================

let selectedCategory = "html";

let currentQuestionIndex = 0;

let answeredQuestions = 0;


// =====================================================
// START INTERVIEW
// =====================================================

function startInterview(category) {

    selectedCategory = category;

    currentQuestionIndex = 0;

    answeredQuestions = 0;

    interviewContainer.style.display = "block";

    interviewResult.classList.remove("show");

    categoryButtons.forEach(function (button) {

        button.classList.remove("active");

        if (
            button.getAttribute("data-category") === category
        ) {
            button.classList.add("active");
        }

    });

    loadInterviewQuestion();
}


// =====================================================
// LOAD QUESTION
// =====================================================

function loadInterviewQuestion() {

    const questions =
        interviewQuestions[selectedCategory];

    const question =
        questions[currentQuestionIndex];

    if (!question) {
        return;
    }

    // Category name
    interviewCategory.textContent =
        selectedCategory.toUpperCase();

    // Question number
    currentQuestion.textContent =
        currentQuestionIndex + 1;

    // Total questions
    totalQuestions.textContent =
        questions.length;

    // Question
    questionText.textContent =
        question.question;

    // Answer
    answerText.textContent =
        question.answer;

    // Hide answer initially
    answerContainer.style.display = "none";

    // Reset button text
    showAnswerBtn.innerHTML =
        '<i class="bi bi-eye"></i> Show Answer';

    // Progress
    const progress =
        ((currentQuestionIndex + 1) /
            questions.length) * 100;

    interviewProgressBar.style.width =
        progress + "%";

    // Next button text
    if (
        currentQuestionIndex ===
        questions.length - 1
    ) {

        nextInterviewBtn.innerHTML =
            'Finish Interview <i class="bi bi-check2-circle"></i>';

    } else {

        nextInterviewBtn.innerHTML =
            'Next Question <i class="bi bi-arrow-right"></i>';

    }
}


// =====================================================
// SHOW / HIDE ANSWER
// =====================================================

showAnswerBtn.addEventListener(
    "click",
    function () {

        if (
            answerContainer.style.display ===
            "none"
        ) {

            answerContainer.style.display =
                "block";

            showAnswerBtn.innerHTML =
                '<i class="bi bi-eye-slash"></i> Hide Answer';

        } else {

            answerContainer.style.display =
                "none";

            showAnswerBtn.innerHTML =
                '<i class="bi bi-eye"></i> Show Answer';
        }

    }
);


// =====================================================
// NEXT QUESTION
// =====================================================

nextInterviewBtn.addEventListener(
    "click",
    function () {

        answeredQuestions++;

        const questions =
            interviewQuestions[selectedCategory];

        if (
            currentQuestionIndex <
            questions.length - 1
        ) {

            currentQuestionIndex++;

            loadInterviewQuestion();

        } else {

            showInterviewResult();

        }

    }
);


// =====================================================
// SHOW RESULT
// =====================================================

function showInterviewResult() {

    interviewContainer.style.display =
        "none";

    interviewResult.classList.add("show");

    completedQuestions.textContent =
        answeredQuestions +
        " / " +
        interviewQuestions[selectedCategory].length;

    resultMessage.textContent =
        "Great job! You completed the " +
        selectedCategory.toUpperCase() +
        " interview practice. Keep practicing to improve your interview confidence.";

    window.scrollTo({
        top: interviewResult.offsetTop - 100,
        behavior: "smooth"
    });
}


// =====================================================
// RESTART INTERVIEW
// =====================================================

restartInterviewBtn.addEventListener(
    "click",
    function () {

        startInterview(selectedCategory);

        window.scrollTo({
            top: interviewContainer.offsetTop - 100,
            behavior: "smooth"
        });

    }
);


// =====================================================
// CATEGORY BUTTONS
// =====================================================

categoryButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const category =
                this.getAttribute("data-category");

            startInterview(category);

            window.scrollTo({
                top: interviewContainer.offsetTop - 100,
                behavior: "smooth"
            });

        }
    );

});


// =====================================================
// NAVBAR SCROLL
// =====================================================

window.addEventListener(
    "scroll",
    function () {

        const navbar =
            document.querySelector(".navbar");

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }
);


// =====================================================
// START DEFAULT INTERVIEW
// =====================================================

startInterview("html");


// =====================================================
// CONSOLE MESSAGE
// =====================================================

console.log(
    "LearnStack Interview JS Loaded Successfully 🚀"
);