// function Declaration
function add(a, b){
    return a + b;
}

function sub(a, b){
    return a - b;
}

// function expression``
const multiply = function mul(a, b){
    return a * b;
}

// Arrow function
const div =(a, b) => b !== 0 ? a / b : "Cannot divide by 0";

function calclator(a, b, operation) {
    if (operation === "add") return add(a, b);
    if (operation === "sub") return sub(a, b);
    if (operation === "multiply") return multiply(a, b);
    if (operation === "div") return div(a, b);
    return "Invalid operation";
}

console.log(calclator(10, 5, "add"));
console.log(calclator(10, 5, "sub"));
console.log(calclator(10, 5, "multiply"));
console.log(calclator(10, 5, "div"));