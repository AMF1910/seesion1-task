
let studentName = prompt("Enter Student Name:");
let attendance = Number(prompt("Enter Attendance Percentage:"));
let midterm = Number(prompt("Enter Midterm Score:"));
let finalExam = Number(prompt("Enter Final Exam Score:"));
let assignment = Number(prompt("Enter Assignment Score:"));
let tuitionPaid = prompt("Is Tuition Paid? (yes/no)").toLowerCase();

if (tuitionPaid !== "yes") {
    alert("You cannot view your results because tuition is unpaid.");
}
else {
    let total = midterm + finalExam + assignment;
    let grade;
    let status;
    if (attendance < 75) {
        status = "Fail due to low attendance";
        grade = "F";
    }
    else {
        // تحديد التقدير
        if (total >= 90) {
            grade = "A";
        }
        else if (total >= 80) {
            grade = "B";
        }
        else if (total >= 70) {
            grade = "C";
        }
        else if (total >= 60) {
            grade = "D";
        }
        else {
            grade = "F";
        }
        if (total >= 60) {
            status = "Pass";
        }
        else {
            status = "Fail";
        }
    }
    alert(
        "Student Name: " + studentName +
        "\nTotal Score: " + total +
        "\nGrade: " + grade +
        "\nStatus: " + status
    );
    // Bonus
    if (grade === "A") {
        alert("Congratulations! You are eligible for a scholarship.");
    }
}