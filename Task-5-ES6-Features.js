// 1. TEMPLATE LITERALS

console.log("========== TEMPLATE LITERALS ==========");

let name = "John";
let age = 25;

console.log(`My name is ${name} and I am ${age} years old`);


// 2. DESTRUCTURING

console.log("\n========== DESTRUCTURING ==========");


// Array Destructuring

const numbers = [10, 20, 30];

const [first, second, third] = numbers;

console.log(first);
console.log(second);
console.log(third);


// Object Destructuring

const user = {
    username: "Alex",
    city: "London",
    age: 30
};

const { username, city } = user;

console.log(username);
console.log(city);


// 3. SPREAD OPERATOR

console.log("\n========== SPREAD OPERATOR ==========");

const arr1 = [1, 2, 3];

const arr2 = [...arr1, 4, 5];

console.log(arr2);


// Object Spread

const person = {
    name: "Sam",
    age: 22
};

const updatedPerson = {
    ...person,
    country: "USA"
};

console.log(updatedPerson);


// 4. REST OPERATOR

console.log("\n========== REST OPERATOR ==========");

function add(...values) {

    return values.reduce((sum, value) => sum + value, 0);

}

console.log(add(10,20,30,40));


// 5. OPTIONAL CHAINING

console.log("\n========== OPTIONAL CHAINING ==========");

const student = {
    profile: {
        email: "student@gmail.com"
    }
};

console.log(student.profile?.email);

console.log(student.address?.city);


// 6. NULLISH COALESCING

console.log("\n========== NULLISH COALESCING ==========");

let username1 = null;

let displayName = username1 ?? "Guest";

console.log(displayName);


// 7. ENHANCED OBJECT LITERALS

console.log("\n========== ENHANCED OBJECT LITERALS ==========");

let productName = "Laptop";
let price = 50000;

const product = {

    productName,
    price,

    showDetails(){
        console.log(`${this.productName} costs ${this.price}`);
    }

};

console.log(product);

product.showDetails();