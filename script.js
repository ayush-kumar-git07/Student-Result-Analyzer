// ===============================
// Student Result Analyzer
// ===============================

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

calculateBtn.addEventListener("click", calculateResult);
resetBtn.addEventListener("click", resetForm);

function calculateResult() {

    const studentName = document.getElementById("studentName").value.trim();
    const rollNumber = document.getElementById("rollNumber").value.trim();
    const semester = document.getElementById("semester").value.trim();

    const markInputs = document.querySelectorAll(".marks");

    const error = document.getElementById("error");

    error.textContent = "";

    if (studentName === "" || rollNumber === "" || semester === "") {
        error.textContent = "Please fill all student details.";
        return;
    }

    let marks = [];

    for (let input of markInputs) {

        if (input.value === "") {
            error.textContent = "Please enter all subject marks.";
            return;
        }

        let value = Number(input.value);

        if (value < 0 || value > 100) {
            error.textContent = "Marks should be between 0 and 100.";
            return;
        }

        marks.push(value);
    }

    let total = 0;
    let highest = marks[0];
    let lowest = marks[0];
    let passCount = 0;
    let failCount = 0;

    for (let mark of marks) {

        total += mark;

        if (mark > highest)
            highest = mark;

        if (mark < lowest)
            lowest = mark;

        if (mark >= 35)
            passCount++;
        else
            failCount++;
    }

    let average = total / marks.length;
    let percentage = (total / (marks.length * 100)) * 100;

    let grade = "";
    let result = "";

    if (failCount > 0) {
        grade = "F";
        result = "FAIL";
    }
    else {

        if (percentage >= 90)
            grade = "A+";
        else if (percentage >= 80)
            grade = "A";
        else if (percentage >= 70)
            grade = "B";
        else if (percentage >= 60)
            grade = "C";
        else if (percentage >= 50)
            grade = "D";
        else
            grade = "F";

        result = "PASS";
    }

    // Display Student Info

    document.getElementById("displayName").textContent = studentName;
    document.getElementById("displayRoll").textContent = rollNumber;
    document.getElementById("displaySemester").textContent = semester;

    // Display Result

    document.getElementById("totalMarks").textContent = total;
    document.getElementById("averageMarks").textContent = average.toFixed(2);
    document.getElementById("percentage").textContent = percentage.toFixed(2) + "%";
    document.getElementById("highest").textContent = highest;
    document.getElementById("lowest").textContent = lowest;
    document.getElementById("passSubjects").textContent = passCount;
    document.getElementById("failSubjects").textContent = failCount;
    document.getElementById("grade").textContent = grade;

    const resultElement = document.getElementById("result");

    resultElement.textContent = result;

    if (result === "PASS") {
        resultElement.className = "pass";
    } else {
        resultElement.className = "fail";
    }

    // Progress Bar

    const progressBar = document.getElementById("progressBar");

    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage.toFixed(2) + "%";
}

function resetForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";
    document.getElementById("semester").value = "";

    const markInputs = document.querySelectorAll(".marks");

    markInputs.forEach(input => {
        input.value = "";
    });

    document.getElementById("displayName").textContent = "-";
    document.getElementById("displayRoll").textContent = "-";
    document.getElementById("displaySemester").textContent = "-";

    document.getElementById("totalMarks").textContent = "0";
    document.getElementById("averageMarks").textContent = "0";
    document.getElementById("percentage").textContent = "0%";
    document.getElementById("highest").textContent = "0";
    document.getElementById("lowest").textContent = "0";
    document.getElementById("passSubjects").textContent = "0";
    document.getElementById("failSubjects").textContent = "0";
    document.getElementById("grade").textContent = "-";

    const resultElement = document.getElementById("result");

    resultElement.textContent = "-";
    resultElement.className = "";

    document.getElementById("error").textContent = "";

    const progressBar = document.getElementById("progressBar");

    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
}