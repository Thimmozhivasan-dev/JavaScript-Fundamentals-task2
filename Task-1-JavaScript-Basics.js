
// TASK 1 - JAVASCRIPT BASICS

console.log("========== 1. DATA TYPES ==========");


let age = 25;
console.log("Age:", age, "| Type:", typeof age);

let name = "John";
console.log("Name:", name, "| Type:", typeof name);

let isStudent = true;
console.log("Is Student:", isStudent, "| Type:", typeof isStudent);

let city;
console.log("City:", city, "| Type:", typeof city);

let country = null;
console.log("Country:", country, "| Type:", typeof country);

let bigNumber = 1234567890123456789012345678901234567890n;
console.log("Big Number:", bigNumber, "| Type:", typeof bigNumber);

let id = Symbol("id");
console.log("ID:", id, "| Type:", typeof id);

// 2. TYPE CONVERSION

console.log("\n========== 2. TYPE CONVERSION ==========");

// String to Number
let strNumber = "100";
let num = Number(strNumber);
console.log(num, typeof num);

// Number to String
let number = 250;
let str = String(number);
console.log(str, typeof str);

// Boolean to Number
console.log(Number(true));
console.log(Number(false));

// Number to Boolean
console.log(Boolean(1));
console.log(Boolean(0));

// String to Boolean
console.log(Boolean("Hello"));
console.log(Boolean(""));

// parseInt
console.log(parseInt("250"));

// parseFloat
console.log(parseFloat("25.75"));



// 3. OPERATORS

console.log("\n========== 3. OPERATORS ==========");

let a = 10;
let b = 3;

// Arithmetic Operators
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponent:", a ** b);

// Assignment Operators
let x = 5;
x += 2;
console.log("x += 2:", x);

x -= 1;
console.log("x -= 1:", x);

x *= 3;
console.log("x *= 3:", x);

// Comparison Operators
console.log("a > b:", a > b);
console.log("a < b:", a < b);
console.log("a == b:", a == b);
console.log("a != b:", a != b);
console.log("a === 10:", a === 10);

// Logical Operators
console.log(true && true);
console.log(true && false);
console.log(true || false);
console.log(!true);

// Ternary Operator
let age2 = 20;
let result = age2 >= 18 ? "Adult" : "Minor";
console.log(result);



// 4. IF...ELSE

console.log("\n========== 4. IF...ELSE ==========");

// Even or Odd
let number1 = 17;

if (number1 % 2 === 0) {
    console.log(number1 + " is Even");
} else {
    console.log(number1 + " is Odd");
}

// Positive, Negative or Zero
let value = -10;

if (value > 0) {
    console.log("Positive");
} else if (value < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Largest of Three Numbers
let n1 = 50;
let n2 = 90;
let n3 = 30;

if (n1 >= n2 && n1 >= n3) {
    console.log("Largest:", n1);
} else if (n2 >= n1 && n2 >= n3) {
    console.log("Largest:", n2);
} else {
    console.log("Largest:", n3);
}

// Grade Calculator
let marks = 78;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 60) {
    console.log("Grade D");
} else {
    console.log("Fail");
}

// Voting Eligibility
let personAge = 20;

if (personAge >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible");
}



// 5. SWITCH

console.log("\n========== 5. SWITCH ==========");

// Day
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}

// Calculator
let operator = "+";
let num1 = 15;
let num2 = 10;

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    default:
        console.log("Invalid Operator");
}



// 6. LOOPS

console.log("\n========== 6. FOR LOOP ==========");

// Print 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Sum of 1 to 10
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Sum =", sum);

// Multiplication Table
let table = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${table} x ${i} = ${table * i}`);
}

// Factorial
let factorial = 1;

for (let i = 1; i <= 5; i++) {
    factorial *= i;
}

console.log("Factorial =", factorial);



// WHILE LOOP

console.log("\n========== WHILE LOOP ==========");

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}



// DO...WHILE LOOP

console.log("\n========== DO...WHILE LOOP ==========");

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);



// FOR...OF

console.log("\n========== FOR...OF ==========");

let fruits = ["Apple", "Banana", "Orange", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

let message = "JavaScript";

for (let letter of message) {
    console.log(letter);
}



// FOR...IN

console.log("\n========== FOR...IN ==========");

let student = {
    name: "John",
    age: 22,
    course: "JavaScript"
};

for (let key in student) {
    console.log(key + ":", student[key]);
}

// PRACTICE CHALLENGES

console.log("\n========== PRACTICE CHALLENGES ==========");

// Student Grade
let studentMarks = 88;

if (studentMarks >= 50) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}

// ATM Balance
let balance = 5000;
let withdraw = 2000;

if (withdraw <= balance) {
    balance -= withdraw;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
} else {
    console.log("Insufficient Balance");
}

// Login System
let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}

// Electricity Bill
let units = 120;
let bill = units * 5;
console.log("Electricity Bill:", bill);


let a=10;
let b= string(a);

let a="10";
let b= a;




console.log("========== STUDENT GRADE CALCULATOR ==========");

// Student Details
let studentName = "Alex";

// Marks
let tamil = 85;
let english = 78;
let maths = 92;
let science = 88;
let social = 80;

// Total
let total = tamil + english + maths + science + social;

// Average
let average = total / 5;

// Grade
let grade;

if (average >= 90) {
    grade = "A+";
}
else if (average >= 80) {
    grade = "A";
}
else if (average >= 70) {
    grade = "B";
}
else if (average >= 60) {
    grade = "C";
}
else if (average >= 50) {
    grade = "D";
}
else {
    grade = "Fail";
}

// Display Result
console.log("Student Name :", studentName);
console.log("-------------------------------");
console.log("Tamil    :", tamil);
console.log("English  :", english);
console.log("Maths    :", maths);
console.log("Science  :", science);
console.log("Social   :", social);

console.log("-------------------------------");
console.log("Total    :", total);
console.log("Average  :", average);
console.log("Grade    :", grade);