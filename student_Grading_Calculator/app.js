
const calculatePercentage = (obtainedMarks, totalMarks) => {
    if (totalMarks <= 0) {
        return null;
    }

    return (obtainedMarks / totalMarks) * 100;
};

const calculateGrade = (percentage) => {
    if (percentage >= 90) {
        return 'A';
    }
    if (percentage >= 80) {
        return 'B';
    }
    if (percentage >= 70) {
        return 'C';
    }
    if (percentage >= 60) {
        return 'D';
    }
    return 'F';
};

const getStudentStatus = (percentage) => {
    return percentage >= 50 ? 'P' : 'F';
};

function displayResult(studentName, obtainedMarks, totalMarks, percentage, grade, status) {
    const name = document.getElementById('name');
    const obt = document.getElementById('obt');
    const tot = document.getElementById('tot');

    name.textContent = studentName;
    obt.textContent = `Obtained Marks: ${obtainedMarks}`;
    tot.textContent = `Total Marks: ${totalMarks} | Percentage: ${percentage.toFixed(2)}% | Grade: ${grade} | Status: ${status}`;
}

const submit = (event) => {
    event.preventDefault();

    const totalMarksInput = document.getElementById('totalMarks');
    const obtainedMarksInput = document.getElementById('obtainedMarks');
    const studentNameInput = document.getElementById('studentName');

    const totalMarks = Number(totalMarksInput.value);
    const obtainedMarks = Number(obtainedMarksInput.value);
    const studentName = studentNameInput.value.trim();

    const percentage = calculatePercentage(obtainedMarks, totalMarks);
    if (percentage === null) {
        alert('Total marks cannot be zero.');
        return;
    }

    const grade = calculateGrade(percentage);
    const status = getStudentStatus(percentage);

    displayResult(studentName, obtainedMarks, totalMarks, percentage, grade, status);
};

const gradingForm = document.getElementById('gradingForm');
gradingForm.onsubmit = submit;