/* ======================================
   ELEMENT REFERENCES
====================================== */
const subjectsContainer = document.getElementById("subjectsContainer");
const addSubjectBtn = document.getElementById("addSubjectBtn");

const totalCreditsEl = document.getElementById("totalCredits");
const totalPointsEl = document.getElementById("totalPoints");
const finalCgpaEl = document.getElementById("finalCgpa");

const prevCgpaInput = document.getElementById("prevCgpa");
const semesterNumberInput = document.getElementById("semesterNumber");

/* ======================================
   MARKS → GRADE POINT (COLLEGE SYSTEM)
====================================== */
function getGradePoint(marks) {
    if (marks >= 79) return 10;
    if (marks >= 69) return 9;
    if (marks >= 59) return 8;
    if (marks >= 54) return 7;
    if (marks >= 49) return 6;
    if (marks >= 44) return 5;
    if (marks >= 39) return 4;
    return 0;
}

/* ======================================
   CREATE SUBJECT CARD
====================================== */
function createSubjectCard() {
    const card = document.createElement("div");
    card.className = "subject-card";

    card.innerHTML = `
    <div class="input-group">
      <label>Marks (out of 100)</label>
      <input type="number" class="marks-input" min="0" max="100" placeholder="e.g. 78">
    </div>

    <div class="input-group">
      <label>Credits</label>
      <select class="credits-input">
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>
    </div>

    <div class="grade-box">
      Grade: <span class="grade-point">–</span>
    </div>

    <button class="remove-btn">Remove</button>
  `;

    return card;
}

/* ======================================
   ADD SUBJECT
====================================== */
addSubjectBtn.addEventListener("click", () => {
    subjectsContainer.appendChild(createSubjectCard());
    calculateCGPA();
});

/* ======================================
   EVENT DELEGATION (INPUT + REMOVE)
====================================== */
subjectsContainer.addEventListener("input", function (e) {
    if (e.target.classList.contains("marks-input")) {
        const marks = Number(e.target.value);
        const card = e.target.closest(".subject-card");
        const gradeSpan = card.querySelector(".grade-point");

        if (marks >= 0 && marks <= 100) {
            gradeSpan.textContent = getGradePoint(marks);
        } else {
            gradeSpan.textContent = "–";
        }
    }
    calculateCGPA();
});

subjectsContainer.addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-btn")) {
        e.target.closest(".subject-card").remove();
        calculateCGPA();
    }
});

/* ======================================
   MAIN CALCULATION LOGIC
====================================== */
function calculateCGPA() {
    const cards = document.querySelectorAll(".subject-card");

    let currentCredits = 0;
    let currentPoints = 0;

    // CURRENT SEMESTER SGPA FROM SUBJECTS
    cards.forEach(card => {
        const marks = Number(card.querySelector(".marks-input").value);
        const credits = Number(card.querySelector(".credits-input").value);

        if (!isNaN(marks) && marks >= 0 && marks <= 100) {
            const gradePoint = getGradePoint(marks);
            currentCredits += credits;
            currentPoints += gradePoint * credits;
        }
    });

    const currentSGPA =
        currentCredits > 0 ? currentPoints / currentCredits : 0;

    // FETCH PREVIOUS DATA
    const prevCgpa = Number(prevCgpaInput?.value);
    const semesterNumber = Number(semesterNumberInput?.value);

    let finalCGPA;

    // SEMESTER AVERAGE LOGIC
    if (prevCgpa && semesterNumber && semesterNumber > 1) {
        finalCGPA =
            (prevCgpa * (semesterNumber - 1) + currentSGPA) /
            semesterNumber;
    } else {
        // FIRST SEMESTER
        finalCGPA = currentSGPA;
    }

    // UPDATE UI
    totalCreditsEl.textContent = currentCredits;
    totalPointsEl.textContent = currentPoints.toFixed(2);
    finalCgpaEl.textContent = finalCGPA.toFixed(2);
}

/* ======================================
   AUTO RECALCULATE ON PREVIOUS INPUT
====================================== */
prevCgpaInput?.addEventListener("input", calculateCGPA);
semesterNumberInput?.addEventListener("input", calculateCGPA);
