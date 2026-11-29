// Challenge 1:

// function AddTwoNumbers(num1, num2) {
//     return num1 + num2;
// }

// function SubtractTwoNumbers(num1, num2) {
//     return num1 - num2;
// }

// function MultiplyTwoNumbers(num1, num2) {
//     return num1 * num2;
// }

// function DivideTwoNumbers(num1, num2) {
//     if (num2 === 0) {
//         return "Error: Division by zero is not allowed.";
//     }else {
//         return num1 / num2;
//     }
// }

// const result1 = AddTwoNumbers(10, 5);
// console.log("Addition Result: " + result1); 
// const result2 = SubtractTwoNumbers(10, 5);
// console.log("Subtraction Result: " + result2); 
// const result3 = MultiplyTwoNumbers(10, 5);
// console.log("Multiplication Result: " + result3); 
// const result4 = DivideTwoNumbers(10, 0);
// console.log("Division Result: " + result4);



// // Challenge 2: 

// const calculatePercentage = (obtainedmarks, totalMarks) => {
//     if (totalMarks === 0) {
//         return "Error: Total marks cannot be zero.";
//     } else {
//         const percentage = (obtainedmarks / totalMarks) * 100;
//         return percentage.toFixed(2) + "%";
//     }
// }

// const percentageResult = calculatePercentage(85, 100);
// console.log("Percentage: " + percentageResult);
// const percentageResult2 = calculatePercentage(45, 0);
// console.log("Percentage: " + percentageResult2);
// const percentageResult3 = calculatePercentage(75, 150);
// console.log("Percentage: " + percentageResult3);



// Challenge 3:

// function Multiplication(num1, num2) {
//     return num1 * num2;
// }

// const multiplication = function(a, b) {
//     return a * b;
// }

// const multiplicatioN = (x , y) => x * y;

// console.log("Multiplication Result (Function Declaration): " + Multiplication(5, 10));

// const multiplicationResult = multiplication(5, 10);
// console.log("Multiplication Result (Function Expression): " + multiplicationResult);

// const multiplicationResult2 = multiplicatioN(5, 10);
// console.log("Multiplication Result (Arrow Function): " + multiplicationResult2);


// // Challenge 4:

// const createUser = (name = "Guest", age = 18, role = "Student") => {

//     const user = {
//         name: name,
//         age: age,
//         role: role
//     }

//     return user;
// }

// const user1 = createUser("Alice", 25, "Admin");
// console.log("User 1: ", user1);
// const user2 = createUser();
// console.log("User 2: ", user2);
// const user3 = createUser("Bob", 30);
// console.log("User 3: ", user3);


// Challenge 5: Student Mangament using callback function

function processStudent(student , callback) {
    let grade = '';
    if (student.marks >= 80) {
        grade = "A";
    }else if (student.marks >= 60) {
        grade = "B";
    }else if (student.marks >= 40) {
        grade = "C";
    }else {
        grade = "F";
    }
    callback(grade,student);
}

function displayGrade(grade, student) {
    console.log("Student Name: " + student.name);
    console.log("Student Marks: " + student.marks);
    console.log("Student Grade: " + grade);
}


const student1 = {name : "Asif" , marks: 85};
processStudent(student1, displayGrade);