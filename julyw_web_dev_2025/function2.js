
// // function that accepts a callbackfunction
// function greetUser(name, callback){
//     console.log(`Hello, ${name}`);
//     callback();
// }

// // call function
// function displayMessage(){
//     console.log("Welcome to Javascript class")
// }

// greetUser("Sharon", displayMessage);
// function createMultiplier(multiplier){
//     return function(number){
//         return number * multiplier;
//     }
// }

// const double = createMultiplier(2);
// const triple = createMultiplier(3);

// console.log(double(5));
// console.log(triple(5));

// const person = {
//     firstName:"Micheal", 
//     lastName:"Precious"
// };

// function greet(greeting, punction) {
//     console.log(`${this.firstName} ${this.lastName}${punction}`);
// }
// greet.call(person, "Hello", "...");
// greet.apply(person, ["good evening ", "."]);
// const user = {
//     name: "Precious",
//     getDetail(){
//         console.log(`User: ${this.name}`);
//     }
// };
// const getUser = user.getDetail.bind(user);

// setTimeout(getUser);
// (function (){
//     console.log("This runs immidiately");
// })();
// const message = (function (name){
//     return `Welcome, ${name}`;
// })("Michael");

// console.log(message);
// closure
function cTNSreateCounter (){
    let count = 0;

    return function (){
        count++;
        console.log(`Current count: ${count}`);
    };
}
const counter =createCounter();
counter();
counter();
counter();
