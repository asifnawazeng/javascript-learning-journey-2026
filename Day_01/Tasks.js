// Task1: Result Analyzer

const studentName = "Asif Nawaz";
const totalMarks = 1100;
let obtainedMarks = 900;

let percentage = (obtainedMarks / totalMarks) * 100;

let status;
if (percentage > 50) {
    status = "Passed";
} else {
    status = "Failed";
}

let Grade;
if (percentage >= 90) {
    Grade = "A+";
}else if (percentage >= 80) {
    Grade = "A";
}else if (percentage >= 70) {
    Grade = "B";
}else if (percentage >= 60) {
    Grade = "C";
}else if (percentage >= 50) {
    Grade = "D";
}else {
    Grade = "F";
}


const result = {
    studentName: studentName,
    totalMarks: totalMarks,
    obtainedMarks: obtainedMarks,
    percentage: percentage.toFixed(2) + "%",
    status: status,
    Grade: Grade
};

console.log(result);


// Task2: Shopping Cart Calculator

const cart = [
    { name: "Laptop", price: 1000, quantity: 3 },
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 75, quantity: 1 }
];

let subTotal = 0;
let total = 0;
cart.forEach(item => {
    item.total = item.price * item.quantity;
   subTotal += item.total;
});

let discount = 0;
if (subTotal >= 5000) {
    // Apply discount or additional logic
    discount = subTotal * 0.10; // Apply 10% discount
}

 let finalTotal = subTotal - discount;

console.log("Subtotal:", subTotal);
console.log("Discount:", discount);
console.log("FinalTotal: " , finalTotal.toFixed(2));