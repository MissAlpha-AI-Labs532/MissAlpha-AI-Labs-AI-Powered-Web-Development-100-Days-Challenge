/* =========================================
   LEARNSTACK - MY NOTES
========================================= */


/* =========================================
   COURSE NAMES
========================================= */

const courseNames = {

    html: "HTML Fundamentals",

    css: "CSS Mastery",

    javascript: "JavaScript Complete Course",

    python: "Python Programming",

    ai: "Artificial Intelligence",

    cybersecurity: "Cybersecurity Fundamentals",

    data: "Data Analytics",

    cloud: "Cloud & DevOps",

    career: "Career & Placement"

};


/* =========================================
   VARIABLES
========================================= */

const notesContainer =
    document.getElementById("notesContainer");

const noNotes =
    document.getElementById("noNotes");

const notesCount =
    document.getElementById("notesCount");

const notesSearch =
    document.getElementById("notesSearch");


let allNotes = [];


/* =========================================
   GET ALL NOTES
========================================= */

function getAllNotes() {

    allNotes = [];

    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);

        if (!key.startsWith("notes_")) {
            continue;
        }


        const noteText =
            localStorage.getItem(key);


        if (!noteText || noteText.trim() === "") {
            continue;
        }


        /*
            Example key:

            notes_javascript_1

            notes_html_2
        */

        const parts =
            key.split("_");


        const course =
            parts[1];

        const unit =
            parts[2];


        allNotes.push({

            key: key,

            course: course,

            unit: unit,

            courseName:
                courseNames[course] || course,

            note: noteText,

            title:
                "Unit " + unit

        });

    }


    /*
        Latest notes first
    */

    allNotes.reverse();


    displayNotes(allNotes);
}


/* =========================================
   DISPLAY NOTES
========================================= */

function displayNotes(notes) {

    notesContainer.innerHTML = "";


    notesCount.textContent =
        notes.length;


    if (notes.length === 0) {

        noNotes.style.display = "block";

        return;

    }


    noNotes.style.display = "none";


    notes.forEach(function (note) {

        const col =
            document.createElement("div");

        col.className =
            "col-lg-4 col-md-6";


        col.innerHTML = `

            <div class="note-card">

                <div class="note-top">

                    <div class="note-icon">
                        <i class="bi bi-journal-text"></i>
                    </div>

                    <button
                        class="delete-note"
                        onclick="deleteNote('${note.key}')"
                        title="Delete Note"
                    >
                        <i class="bi bi-trash3"></i>
                    </button>

                </div>


                <div class="note-course">
                    ${note.courseName}
                </div>


                <h3 class="note-title">
                    ${note.title}
                </h3>


                <div class="note-content">
                    ${escapeHTML(note.note)}
                </div>


                <div class="note-footer">

                    <i class="bi bi-bookmark"></i>

                    Saved from Learning

                </div>

            </div>

        `;


        notesContainer.appendChild(col);

    });

}


/* =========================================
   DELETE NOTE
========================================= */

function deleteNote(key) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this note?"
        );


    if (!confirmDelete) {
        return;
    }


    localStorage.removeItem(key);


    getAllNotes();

}


/* =========================================
   SEARCH NOTES
========================================= */

notesSearch.addEventListener(
    "input",
    function () {

        const searchValue =
            this.value
                .toLowerCase()
                .trim();


        const filteredNotes =
            allNotes.filter(function (note) {

                return (

                    note.courseName
                        .toLowerCase()
                        .includes(searchValue)

                    ||

                    note.note
                        .toLowerCase()
                        .includes(searchValue)

                    ||

                    note.title
                        .toLowerCase()
                        .includes(searchValue)

                );

            });


        displayNotes(filteredNotes);

    }
);


/* =========================================
   HTML ESCAPE
========================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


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
   LOAD NOTES
========================================= */

getAllNotes();


console.log(
    "LearnStack Notes JS Loaded Successfully 🚀"
);