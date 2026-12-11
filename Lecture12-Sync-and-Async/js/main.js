// Synchronous Task
console.log("First");

// Asynchronous Task
setTimeout(() => console.log("Second"), 3000); // ms

// Syncrhonous Task
console.log("Third");

let count = 0;


let timer = setInterval(() => {
    console.log("Count:", count);
    
    count++;

    if (count > 5) {
        clearInterval(timer);
    }
}, 1000);

console.log("Other work...");

var d = new Date();
var currentYear = d.getFullYear();
var birthYear = 2003;

var age = currentYear - birthYear;

console.log(age);

function first() {
    console.log("First Method");
}

// Caller Function
function second() {
    first();
    console.log("Second Method");
}

second();