
const subjectList = document.getElementById("subjectList");

function addSubject() {
    const row = document.createElement("div");
    row.className = "subject-row";

    row.innerHTML = `
        <input type="text" placeholder="Subject Name" class="name">
        <input type="number" placeholder="Grade" class="grade"
            min="1" max="5" step="0.01">
        <input type="number" placeholder="Units" class="units"
            min="0.01" step="0.01">
        <button class="remove-btn" onclick="this.parentElement.remove()">
            X
        </button>
    `;

    subjectList.appendChild(row);
}

function calculateGWA() {
    const grades = document.querySelectorAll(".grade");
    const units = document.querySelectorAll(".units");

    let totalWeighted = 0;
    let totalUnits = 0;

    for (let i = 0; i < grades.length; i++) {
        const grade = parseFloat(grades[i].value);
        const unit = parseFloat(units[i].value);

        if (
            !Number.isFinite(grade) ||
            !Number.isFinite(unit) ||
            grade < 1 ||
            grade > 5 ||
            unit <= 0
        ) {
            alert("Please enter valid grades (1-5) and units for every subject.");
            return;
        }

        totalWeighted += grade * unit;
        totalUnits += unit;
    }

    if (totalUnits === 0) {
        alert("Please add at least one subject.");
        return;
    }

    const gwa = totalWeighted / totalUnits;

    document.getElementById("gwa").textContent =
        gwa.toFixed(2);

    document.getElementById("totalUnits").textContent =
        "Total Units: " + totalUnits;
}

function resetCalculator() {
    subjectList.innerHTML = "";
    document.getElementById("gwa").textContent = "0.00";
    document.getElementById("totalUnits").textContent =
        "Total Units: 0";

    addSubject();
}

addSubject();
