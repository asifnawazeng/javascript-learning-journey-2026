// // Grading system using if else statements

// let marks = 85;
// let grade = '';

// if (marks >= 90) {
//     grade = 'A+'
// } else if (marks >= 80) {
//     grade = 'A';
// } else if (marks >= 70) {
//     grade = 'B';
// } else if (marks >= 60) {
//     grade = 'C';
// } else if (marks >= 50) {
//     grade = 'D';
// } else {
//     grade = 'F';
// }

// if (grade === 'F') {
//     console.log("You have failed the exam.");
// } else {
//     console.log("Your grade is: " + grade + ". Congratulations! You have passed the exam.");
// }



// // Challenge 2: Multiplication Table

// let number = 5;

// for (let i = 1; i <= 10; i++) {
//     console.log(number + " x " + i + " = " + (number * i));
// }


// // Challenge 3: Menu Based Calculator

// let num1 = 10;
// let num2 = 5;
// let operation = 'multiply'; // Change this to 'add', 'subtract', or 'divide' for different operations


// switch (operation){
//     case 'add':
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case 'subtract':
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case 'multiply':
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case 'divide':
//         if (num2 === 0) {
//             console.log("Error: Division by zero is not allowed.");
//         } else {    
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         }
//         break;
//     default:
//         console.log("Invalid operation");
// }



// // Challenge 4: Even or Odd Number Checker

// let number = 7;
// if (number % 2 === 0) { 
//     console.log(number + " is an even number.");
// } else {
//     console.log(number + " is an odd number.");
// }


// // Challenge 5: Number Anayzer
let count = 0;
for (let i = 1; i <= 50; i++) {

    if(i % 3 === 0) {
        continue; // Skip numbers divisible by 3
    }
    if(i == 40) {
        break; // Stop the loop when i reaches 40
    }

    console.log(i);
    count++;
}

console.log("Total numbers printed: " + count);