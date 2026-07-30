
// TASK 4 - ASYNCHRONOUS JAVASCRIPT

console.log("========== 1. SYNCHRONOUS vs ASYNCHRONOUS ==========");

// Synchronous
console.log("Start");
console.log("Learning JavaScript");
console.log("End");

// Asynchronous
console.log("\nAsynchronous Example");

console.log("Start");

setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000);

console.log("End");

// 2. CALLBACK FUNCTIONS

console.log("\n========== 2. CALLBACK FUNCTIONS ==========");

function downloadFile(fileName, callback) {
    console.log("Downloading:", fileName);

    setTimeout(() => {
        console.log(fileName + " Download Complete");
        callback();
    }, 2000);
}

function openFile() {
    console.log("Opening File...");
}

downloadFile("JavaScript.pdf", openFile);

// 3. PROMISES

console.log("\n========== 3. PROMISES ==========");

const promise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Promise Resolved Successfully");
    } else {
        reject("Promise Rejected");
    }

});

promise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    })
    .finally(() => {
        console.log("Promise Finished");
    });

// 4. ASYNC / AWAIT

console.log("\n========== 4. ASYNC / AWAIT ==========");

function fetchData() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve("Data Loaded Successfully");

        }, 3000);

    });

}

async function getData() {

    console.log("Loading...");

    const data = await fetchData();

    console.log(data);

}

getData();

// 5. TRY...CATCH

console.log("\n========== 5. TRY...CATCH ==========");

try {

    let result = 10 / 2;

    console.log(result);

} catch (error) {

    console.log(error);

}

// 6. FETCH API - GET


console.log("\n========== 6. FETCH GET ==========");

async function getUsers() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        const users = await response.json();

        console.log(users);

        users.forEach(user => {

            console.log(user.name);

        });

    } catch (error) {

        console.log(error);

    }

}

getUsers();


// 7. FETCH API - POST

console.log("\n========== 7. FETCH POST ==========");

async function createUser() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name: "John",

                email: "john@gmail.com"

            })

        });

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error);

    }

}

createUser();



// 8. FETCH ERROR HANDLING


console.log("\n========== 8. FETCH ERROR HANDLING ==========");

async function fetchWrongURL() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/invalid-url");

        if (!response.ok) {

            throw new Error("404 - Resource Not Found");

        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error.message);

    }

}

fetchWrongURL();

// PRACTICE CHALLENGES


console.log("\n========== PRACTICE CHALLENGES ==========");

// ------------------------------------------
// Fake Login using Promise
// ------------------------------------------

function login(username, password) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (username === "admin" && password === "1234") {

                resolve("Login Successful");

            } else {

                reject("Invalid Username or Password");

            }

        }, 2000);

    });

}

login("admin", "1234")
.then(message => console.log(message))
.catch(error => console.log(error));


// Weather App Simulation


function getWeather() {

    return new Promise(resolve => {

        setTimeout(() => {

            resolve({

                city: "Chennai",

                temperature: 34,

                condition: "Sunny"

            });

        }, 2000);

    });

}

async function weather() {

    const data = await getWeather();

    console.log(data);

}

weather();



// Todo List


async function getTodos() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

        const todos = await response.json();

        todos.forEach(todo => {

            console.log(todo.title);

        });

    } catch (error) {

        console.log(error);

    }

}

getTodos();



// Users List


async function usersList() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        const users = await response.json();

        users.forEach(user => {

            console.log(user.name + " - " + user.email);

        });

    } catch (error) {

        console.log(error);

    }

}

usersList();

console.log("\n========== END OF TASK 4 ==========");