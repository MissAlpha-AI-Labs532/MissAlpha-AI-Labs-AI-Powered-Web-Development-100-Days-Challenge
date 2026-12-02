/* =====================================================
   LEARNSTACK PRACTICE JS
   ===================================================== */


/* =====================================================
   QUESTIONS DATA
   ===================================================== */

const practiceQuestions = {

    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyperlinks Text Mark Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },

        {
            question: "Which tag is used to create a paragraph?",
            options: [
                "h1 tag",
                "p tag",
                "div tag",
                "para tag"
            ],
            answer: 1
        },

        {
            question: "Which tag is used to create a hyperlink?",
            options: [
                "link tag",
                "href tag",
                "a tag",
                "url tag"
            ],
            answer: 2
        },

        {
            question: "Which tag is used to insert an image?",
            options: [
                "image tag",
                "img tag",
                "src tag",
                "picture tag"
            ],
            answer: 1
        },

        {
            question: "Which HTML tag is used for the largest heading?",
            options: [
                "h6 tag",
                "heading tag",
                "h1 tag",
                "head tag"
            ],
            answer: 2
        }
    ],


    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            answer: 1
        },

        {
            question: "Which property is used to change text color?",
            options: [
                "text-color",
                "font-color",
                "color",
                "text-style"
            ],
            answer: 2
        },

        {
            question: "Which property is used to change the background color?",
            options: [
                "background-color",
                "bg-color",
                "background-style",
                "color-background"
            ],
            answer: 0
        },

        {
            question: "Which CSS property controls the size of text?",
            options: [
                "text-size",
                "font-size",
                "font-style",
                "size"
            ],
            answer: 1
        },

        {
            question: "Which CSS layout system is commonly used for one-dimensional layouts?",
            options: [
                "Float",
                "Grid",
                "Flexbox",
                "Position"
            ],
            answer: 2
        }
    ],


    javascript: [
        {
            question: "What is JavaScript mainly used for?",
            options: [
                "Creating database tables",
                "Adding interactivity to web pages",
                "Creating only images",
                "Designing hardware"
            ],
            answer: 1
        },

        {
            question: "Which keyword is used to declare a variable that can be reassigned?",
            options: [
                "const",
                "let",
                "fixed",
                "static"
            ],
            answer: 1
        },

        {
            question: "Which method is used to print something in the browser console?",
            options: [
                "print()",
                "console.log()",
                "display()",
                "write.console()"
            ],
            answer: 1
        },

        {
            question: "Which symbol is used for a single-line comment in JavaScript?",
            options: [
                "<!-- -->",
                "#",
                "//",
                "/* */"
            ],
            answer: 2
        },

        {
            question: "Which method converts JSON text into a JavaScript object?",
            options: [
                "JSON.parse()",
                "JSON.convert()",
                "JSON.object()",
                "JSON.toObject()"
            ],
            answer: 0
        }
    ],


    python: [
        {
            question: "Which keyword is used to define a function in Python?",
            options: [
                "function",
                "func",
                "def",
                "define"
            ],
            answer: 2
        },

        {
            question: "Which symbol is used to create a comment in Python?",
            options: [
                "//",
                "#",
                "/* */",
                "<!-- -->"
            ],
            answer: 1
        },

        {
            question: "Which function is used to display output in Python?",
            options: [
                "console.log()",
                "display()",
                "print()",
                "output()"
            ],
            answer: 2
        },

        {
            question: "Which data type stores True or False?",
            options: [
                "String",
                "Integer",
                "Boolean",
                "Float"
            ],
            answer: 2
        },

        {
            question: "Which keyword is used to create a class in Python?",
            options: [
                "class",
                "ClassName",
                "object",
                "struct"
            ],
            answer: 0
        }
    ],


    react: [
        {
            question: "What is React?",
            options: [
                "A database",
                "A JavaScript library",
                "A programming language",
                "An operating system"
            ],
            answer: 1
        },

        {
            question: "Which hook is used to manage state in React?",
            options: [
                "useEffect",
                "useState",
                "useData",
                "useComponent"
            ],
            answer: 1
        },

        {
            question: "Which hook is commonly used for side effects?",
            options: [
                "useState",
                "useEffect",
                "useStyle",
                "useAction"
            ],
            answer: 1
        },

        {
            question: "What is JSX?",
            options: [
                "A database",
                "A CSS framework",
                "JavaScript XML syntax",
                "A backend language"
            ],
            answer: 2
        },

        {
            question: "What are props mainly used for in React?",
            options: [
                "Passing data between components",
                "Creating databases",
                "Writing CSS",
                "Starting a server"
            ],
            answer: 0
        }
    ],


    database: [
        {
            question: "What is a database?",
            options: [
                "A collection of organized data",
                "A programming language",
                "A web browser",
                "A CSS framework"
            ],
            answer: 0
        },

        {
            question: "What does SQL stand for?",
            options: [
                "Simple Query Language",
                "Structured Query Language",
                "System Query Language",
                "Standard Question Language"
            ],
            answer: 1
        },

        {
            question: "Which SQL command is used to retrieve data?",
            options: [
                "GET",
                "FETCH",
                "SELECT",
                "SHOWDATA"
            ],
            answer: 2
        },

        {
            question: "Which SQL command is used to add new data?",
            options: [
                "ADD",
                "INSERT",
                "CREATE DATA",
                "PUT"
            ],
            answer: 1
        },

        {
            question: "Which SQL command is used to remove records?",
            options: [
                "REMOVE",
                "CLEAR",
                "DELETE",
                "DROP RECORD"
            ],
            answer: 2
        }
    ]

};


/* =====================================================
   DOM ELEMENTS
   ===================================================== */

const categoryButtons =
    document.querySelectorAll(".practice-category");

const quizCategory =
    document.getElementById("quizCategory");

const currentQuestionElement =
    document.getElementById("currentQuestion");

const totalQuestionsElement =
    document.getElementById("totalQuestions");

const questionText =
    document.getElementById("questionText");

const optionsContainer =
    document.getElementById("optionsContainer");

const nextBtn =
    document.getElementById("nextBtn");

const quizProgressBar =
    document.getElementById("quizProgressBar");

const quizContainer =
    document.getElementById("quizContainer");

const resultContainer =
    document.getElementById("resultContainer");

const finalScore =
    document.getElementById("finalScore");

const resultMessage =
    document.getElementById("resultMessage");

const restartBtn =
    document.getElementById("restartBtn");


/* =====================================================
   QUIZ VARIABLES
   ===================================================== */

let selectedCategory = "html";
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;


/* =====================================================
   CATEGORY NAMES
   ===================================================== */

const categoryNames = {

    html: "HTML Practice",

    css: "CSS Practice",

    javascript: "JavaScript Practice",

    python: "Python Practice",

    react: "React Practice",

    database: "Database Practice"

};


/* =====================================================
   START QUIZ
   ===================================================== */

function startQuiz(category) {

    selectedCategory = category;

    currentQuestionIndex = 0;

    score = 0;

    selectedAnswer = null;

    quizContainer.style.display = "block";

    resultContainer.classList.remove("show");

    quizCategory.textContent =
        categoryNames[category];

    totalQuestionsElement.textContent =
        practiceQuestions[category].length;

    loadQuestion();
}


/* =====================================================
   LOAD QUESTION
   ===================================================== */

function loadQuestion() {

    const questions =
        practiceQuestions[selectedCategory];

    const currentQuestion =
        questions[currentQuestionIndex];


    /* Reset answer */

    selectedAnswer = null;


    /* Question number */

    currentQuestionElement.textContent =
        currentQuestionIndex + 1;


    /* Question text */

    questionText.textContent =
        currentQuestion.question;


    /* Remove old options */

    optionsContainer.innerHTML = "";


    /* Create all 4 options */

    currentQuestion.options.forEach(
        function (option, index) {

            const optionButton =
                document.createElement("button");

            optionButton.type = "button";

            optionButton.className =
                "option-btn";


            optionButton.innerHTML = `
                <span class="option-letter">
                    ${String.fromCharCode(65 + index)}
                </span>

                <span class="option-text">
                    ${option}
                </span>
            `;


            optionButton.addEventListener(
                "click",
                function () {

                    selectAnswer(
                        index,
                        optionButton
                    );

                }
            );


            optionsContainer.appendChild(
                optionButton
            );

        }
    );


    /* Progress */

    const progress =
        ((currentQuestionIndex + 1) /
            questions.length) * 100;

    quizProgressBar.style.width =
        progress + "%";


    /* Button text */

    if (
        currentQuestionIndex ===
        questions.length - 1
    ) {

        nextBtn.innerHTML = `
            Finish Quiz
            <i class="bi bi-check-lg"></i>
        `;

    } else {

        nextBtn.innerHTML = `
            Next Question
            <i class="bi bi-arrow-right"></i>
        `;

    }

}


/* =====================================================
   SELECT ANSWER
   ===================================================== */

function selectAnswer(
    answerIndex,
    selectedButton
) {

    if (selectedAnswer !== null) {
        return;
    }


    selectedAnswer = answerIndex;


    const currentQuestion =
        practiceQuestions[
            selectedCategory
        ][currentQuestionIndex];


    const allOptions =
        document.querySelectorAll(
            "#optionsContainer .option-btn"
        );


    /* Disable options */

    allOptions.forEach(
        function (button) {

            button.disabled = true;

        }
    );


    /* Correct answer */

    if (
        answerIndex ===
        currentQuestion.answer
    ) {

        selectedButton.classList.add(
            "correct"
        );

        score++;

    } else {

        /* Wrong answer */

        selectedButton.classList.add(
            "wrong"
        );


        /* Show correct option */

        allOptions[
            currentQuestion.answer
        ].classList.add(
            "correct"
        );

    }

}


/* =====================================================
   NEXT QUESTION
   ===================================================== */

function nextQuestion() {

    if (selectedAnswer === null) {

        alert(
            "Please select an answer first."
        );

        return;
    }


    const questions =
        practiceQuestions[selectedCategory];


    if (
        currentQuestionIndex ===
        questions.length - 1
    ) {

        showResult();

        return;
    }


    currentQuestionIndex++;

    loadQuestion();

}


/* =====================================================
   SHOW RESULT
   ===================================================== */

function showResult() {

    quizContainer.style.display = "none";

    resultContainer.classList.add(
        "show"
    );


    const total =
        practiceQuestions[
            selectedCategory
        ].length;


    finalScore.textContent =
        `${score} / ${total}`;


    const percentage =
        (score / total) * 100;


    if (percentage === 100) {

        resultMessage.textContent =
            "Perfect score! You have mastered this topic! 🔥";

    } else if (percentage >= 80) {

        resultMessage.textContent =
            "Excellent work! Your concepts are looking strong! 🚀";

    } else if (percentage >= 60) {

        resultMessage.textContent =
            "Good job! Keep practicing to improve further. 💪";

    } else if (percentage >= 40) {

        resultMessage.textContent =
            "Nice attempt! Review the concepts and try again. 📚";

    } else {

        resultMessage.textContent =
            "Keep learning and practicing. You will improve! 🌱";

    }

}


/* =====================================================
   CATEGORY BUTTONS
   ===================================================== */

categoryButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                categoryButtons.forEach(
                    function (btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                this.classList.add(
                    "active"
                );


                const category =
                    this.dataset.category;


                startQuiz(category);

            }
        );

    }
);


/* =====================================================
   NEXT BUTTON
   ===================================================== */

nextBtn.addEventListener(
    "click",
    function () {

        nextQuestion();

    }
);


/* =====================================================
   RESTART BUTTON
   ===================================================== */

restartBtn.addEventListener(
    "click",
    function () {

        startQuiz(selectedCategory);

    }
);


/* =====================================================
   INITIAL QUIZ
   ===================================================== */

startQuiz("html");


/* =====================================================
   CONSOLE
   ===================================================== */

console.log(
    "LearnStack Practice JS Loaded Successfully 🚀"
);