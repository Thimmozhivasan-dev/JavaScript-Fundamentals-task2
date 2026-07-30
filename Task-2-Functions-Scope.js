
// TASK 2 - FUNCTIONS & SCOPE

console.log("========== 1. FUNCTION DECLARATION ==========");

// Function Declaration
function greet() {
    console.log("Welcome to JavaScript");
}

greet();

function add(a, b) {
    return a + b;
}

console.log("Addition:", add(10, 20));

function subtract(a, b) {
    return a - b;
}

console.log("Subtraction:", subtract(50, 20));

function multiply(a, b) {
    return a * b;
}

console.log("Multiplication:", multiply(5, 4));

function divide(a, b) {
    return a / b;
}

console.log("Division:", divide(20, 5));



// 2. FUNCTION EXPRESSION

console.log("\n========== 2. FUNCTION EXPRESSION ==========");

const square = function (num) {
    return num * num;
};

console.log("Square:", square(5));

const cube = function (num) {
    return num * num * num;
};

console.log("Cube:", cube(3));

// 3. ARROW FUNCTIONS


console.log("\n========== 3. ARROW FUNCTIONS ==========");

const sayHello = () => {
    console.log("Hello JavaScript");
};

 sayHello();

const areaOfRectangle = (length, width) => length * width;

console.log("Area:", areaOfRectangle(10, 5));

const average = (a, b, c) => (a + b + c) / 3;

console.log("Average:", average(10, 20, 30));



// 4. PARAMETERS & ARGUMENTS

console.log("\n========== 4. PARAMETERS & ARGUMENTS ==========");

function student(name, age, course) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Course:", course);
}

student("John", 22, "JavaScript");



// 5. DEFAULT PARAMETERS

console.log("\n========== 5. DEFAULT PARAMETERS ==========");

function welcome(name = "Guest") {
    console.log("Welcome", name);
}

welcome();
welcome("David");

function power(number, exponent = 2) {
    return number ** exponent;
}

console.log(power(5));
console.log(power(5, 3));

// 6. REST PARAMETERS

console.log("\n========== 6. REST PARAMETERS ==========");

function sum(...numbers) {
    let total = 0;

    for (let number of numbers) {
        total += number;
    }

    return total;
}

console.log(sum(10, 20));
console.log(sum(10, 20, 30, 40));
console.log(sum(1, 2, 3, 4, 5));

// 7. CALLBACK FUNCTIONS

console.log("\n========== 7. CALLBACK FUNCTIONS ==========");

function display(result) {
    console.log("Result:", result);
}

function calculate(a, b, callback) {
    let answer = a + b;
    callback(answer);
}

calculate(50, 30, display);

function greeting(name, callback) {
    console.log("Hello", name);
    callback();
}

function thankYou() {
    console.log("Thank you for visiting!");
}

greeting("Alice", thankYou);


// 8. CLOSURES

console.log("\n========== 8. CLOSURES ==========");

function counter() {
    let count = 0;

    return function () {
        count++;
        console.log("Count:", count);
    };
}

const increment = counter();

increment();
increment();
increment();

function bankAccount(balance) {
    return function (amount) {
        balance += amount;
        console.log("Current Balance:", balance);
    };
}

const account = bankAccount(1000);

account(500);
account(200);

// 9. THIS KEYWORD

console.log("\n========== 9. THIS KEYWORD ==========");

const employee = {
    name: "John",
    age: 30,

    details: function () {
        console.log(this.name);
        console.log(this.age);
    }
};

employee.details();

// 10. SCOPE


console.log("\n========== 10. SCOPE ==========");

let globalVariable = "I am Global";

function globalScope() {
    console.log(globalVariable);
}

globalScope();

function localScope() {
    let localVariable = "I am Local";
    console.log(localVariable);
}

localScope();

{
    let blockVariable = "Block Scope";
    console.log(blockVariable);
}



// PRACTICE CHALLENGES


console.log("\n========== PRACTICE CHALLENGES ==========");

// Calculator

function calculator(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            return a / b;

        default:
            return "Invalid Operator";
    }
}

console.log(calculator(20, 10, "+"));
console.log(calculator(20, 10, "-"));
console.log(calculator(20, 10, "*"));
console.log(calculator(20, 10, "/"));

// Student Result

function result(name, marks) {
    if (marks >= 50) {
        console.log(name + " Passed");
    } else {
        console.log(name + " Failed");
    }
}

result("John", 80);
result("David", 35);

// Shopping Bill

function shoppingBill(...prices) {
    let total = 0;

    for (let price of prices) {
        total += price;
    }

    console.log("Total Bill:", total);
}

shoppingBill(250, 450, 150, 600);



console.log("\n========== TOTAL MARKS ==========");

function totalMarks(...marks) {

    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    return total;
}

console.log("Total :", totalMarks(90, 80, 95, 70, 88));




console.log("\n========== CALLBACK FUNCTION ==========");

function calculate(a, b, callback) {

    let result = callback(a, b);

    console.log("Result :", result);

}

function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

calculate(10, 20, add);

calculate(10, 20, multiply);

//Employee salary

console.log("\n========== EMPLOYEE SALARY ==========");

function calculateSalary(name, basicSalary) {

    let hra = basicSalary * 0.20;
    let bonus = basicSalary * 0.10;

    let totalSalary = basicSalary + hra + bonus;

    console.log("Employee :", name);
    console.log("Basic Salary :", basicSalary);
    console.log("Total Salary :", totalSalary);

}

calculateSalary("John", 50000);

calculateSalary("Alex", 70000);