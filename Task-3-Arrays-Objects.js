
// TASK 3 - ARRAYS & OBJECTS


console.log("========== 1. ARRAYS ==========");

// Creating Arrays
let numbers = [10, 20, 30, 40, 50];
let fruits = ["Apple", "Banana", "Mango"];
let mixed = [1, "JavaScript", true, null];

console.log(numbers);
console.log(fruits);
console.log(mixed);

// Accessing Elements
console.log(numbers[0]);
console.log(numbers[2]);
console.log(fruits[1]);

// Updating Elements
numbers[1] = 100;
console.log(numbers);

// Looping through Arrays

console.log("\nFor Loop");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

console.log("\nfor...of");
for (let value of numbers) {
    console.log(value);
}


// 2. ARRAY METHODS


console.log("\n========== ARRAY METHODS ==========");

let arr = [10, 20, 30];

console.log("Original:", arr);


arr.push(40);
console.log("push:", arr);


arr.pop();
console.log("pop:", arr);


arr.shift();
console.log("shift:", arr);


arr.unshift(5);
console.log("unshift:", arr);


console.log("slice:", arr.slice(0, 2));


arr.splice(1, 1, 100);
console.log("splice:", arr);


let arr2 = [200, 300];
console.log("concat:", arr.concat(arr2));


console.log("join:", arr.join("-"));


console.log("indexOf:", arr.indexOf(100));


console.log("includes:", arr.includes(20));


let findValue = arr.find(value => value > 50);
console.log("find:", findValue);


let findIndex = arr.findIndex(value => value === 100);
console.log("findIndex:", findIndex);


let doubled = arr.map(value => value * 2);
console.log("map:", doubled);


let filtered = arr.filter(value => value >= 20);
console.log("filter:", filtered);


let total = arr.reduce((sum, value) => sum + value, 0);
console.log("reduce:", total);


console.log("some:", arr.some(value => value > 100));


console.log("every:", arr.every(value => value > 0));


let sortNumbers = [5, 3, 9, 1, 7];
sortNumbers.sort((a, b) => a - b);
console.log("sort:", sortNumbers);


sortNumbers.reverse();
console.log("reverse:", sortNumbers);


let nested = [1, 2, [3, 4], [5, [6, 7]]];
console.log("flat:", nested.flat());
console.log("flat(2):", nested.flat(2));


// 3. OBJECTS


console.log("\n========== OBJECTS ==========");

// Creating Object
let student = {
    name: "John",
    age: 22,
    course: "JavaScript"
};

console.log(student);

// Accessing Properties
console.log(student.name);
console.log(student.age);
console.log(student["course"]);

// Updating Properties
student.age = 23;
console.log(student);

// Adding Property
student.city = "Chennai";
console.log(student);

// Deleting Property
delete student.city;
console.log(student);


// 4. NESTED OBJECTS


console.log("\n========== NESTED OBJECTS ==========");

let employee = {
    id: 101,
    name: "David",

    address: {
        city: "Bangalore",
        state: "Karnataka"
    },

    skills: ["HTML", "CSS", "JavaScript"],

    salary: {
        basic: 30000,
        bonus: 5000
    }
};

console.log(employee);

console.log(employee.address.city);
console.log(employee.address.state);

console.log(employee.skills[0]);
console.log(employee.skills[1]);

console.log(employee.salary.basic);
console.log(employee.salary.bonus);


// 5. ARRAY OF OBJECTS


console.log("\n========== ARRAY OF OBJECTS ==========");

let students = [
    {
        id: 1,
        name: "John",
        marks: 80
    },
    {
        id: 2,
        name: "David",
        marks: 65
    },
    {
        id: 3,
        name: "Alice",
        marks: 92
    }
];

console.log(students);

students.forEach(student => {
    console.log(student.name, student.marks);
});

// map()
let names = students.map(student => student.name);
console.log(names);

// filter()
let passedStudents = students.filter(student => student.marks >= 70);
console.log(passedStudents);

// find()
let firstStudent = students.find(student => student.id === 2);
console.log(firstStudent);

// reduce()
let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log("Total Marks:", totalMarks);


// PRACTICE CHALLENGES


console.log("\n========== PRACTICE CHALLENGES ==========");

// Shopping Cart
let cart = [
    { item: "Laptop", price: 50000 },
    { item: "Mouse", price: 500 },
    { item: "Keyboard", price: 1500 }
];

let bill = cart.reduce((sum, product) => sum + product.price, 0);

console.log("Shopping Bill:", bill);

// Student Database
let database = [
    { name: "John", marks: 85 },
    { name: "David", marks: 45 },
    { name: "Alice", marks: 92 },
    { name: "Bob", marks: 70 }
];

console.log("\nPassed Students");

database
    .filter(student => student.marks >= 50)
    .forEach(student => {
        console.log(student.name);
    });

// Highest Marks
let topper = database.reduce((top, student) => {
    return student.marks > top.marks ? student : top;
});

console.log("Topper:", topper);

// Reverse Array
let values = [1, 2, 3, 4, 5];
console.log(values.reverse());

// Sort Array
let marks = [65, 90, 40, 75, 88];
marks.sort((a, b) => a - b);
console.log(marks);

// Average Marks
let average =
    database.reduce((sum, student) => sum + student.marks, 0) /
    database.length;

console.log("Average Marks:", average);

//without using flat method

const arr = [1, [2, 3], [4]];

const result = [];

arr.forEach(item => {

    if (Array.isArray(item)) {
        result.push(...item);
    } else {
        result.push(item);
    }

});

console.log(result);