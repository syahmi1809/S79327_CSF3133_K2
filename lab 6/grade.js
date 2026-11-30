/*
ERRORS FOUND IN ORIGINAL CODE

1. grade.html Line 9:
   onsubmit should use return checkMark().

2. grade.html Line 17:
   showtable() should be showTable().

3. grade.html:
   CSS file was not linked.

4. grade.js Line 5:
   name = "" should be name === "".

5. grade.js Line 9:
   isNan should be isNaN.

6. grade.js Line 14:
   mark < 0 && mark > 100 should use ||.

7. grade.js Line 28:
   getElementByID should be getElementById.

8. grade.js Line 30:
   style.colour should be style.color.

9. grade.js Line 38:
   Loop should start at 0 instead of 1.

10. grade.js Line 42:
    innerHtml should be innerHTML.
*/

// Check Student Mark
function checkMark() {

    let name = document.forms["gradeForm"]["name"].value;
    let markInput = document.forms["gradeForm"]["mark"].value;

    // Check Empty Name
    if (name.trim() === "") {

        alert("Name must be filled out.");
        return false;
    }

    // Check Empty Mark
    if (markInput.trim() === "") {

        alert("Mark field cannot be empty.");
        return false;
    }

    // Check Numeric Value
    if (isNaN(markInput)) {

        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = Number(markInput);

    // Check Mark Range
    if (mark < 0 || mark > 100) {

        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Calculate Grade
    let grade;

    if (mark >= 80) {

        grade = "A";

    } else if (mark >= 65) {

        grade = "B";

    } else if (mark >= 50) {

        grade = "C";

    } else {

        grade = "F";
    }

    // Display Result
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        name + " got grade " + grade;

    // Change Result Colour
    if (grade === "A" || grade === "B") {

        resultElement.style.color = "green";

    } else if (grade === "C") {

        resultElement.style.color = "orange";

    } else {

        resultElement.style.color = "red";
    }

    // Display Date and Time
    document.getElementById("checkTime").innerHTML =
        "Checked on: " + new Date();

    return false;
}

// Generate Random Mark
function randomMark() {

    let randomNumber = Math.floor(Math.random() * 101);

    document.getElementById("mark").value = randomNumber;
}

// Show Grade Table
function showTable() {

    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";

    tableHTML +=
        "<tr><th>Grade</th><th>Mark range</th></tr>";

    // Loop through all grades
    for (let i = 0; i < grades.length; i++) {

        tableHTML +=
            "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] +
            "</td></tr>";
    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML =
        tableHTML;
}
