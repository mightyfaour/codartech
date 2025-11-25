const { name } = require("ejs");

let students = ["Victory", "Anjola", "Moses"];
// console.log(students[0]);
// console.log(students[1]);
//console.log(students[2]);

let myInfo = ["Anjola", 25, true];

// {} - brace
// [] - square Bracket
// () - bracket
// Array methods/ operations
// push() -> Add item to the end of the array
let fruits =["Apple", "Bananna"];
fruits.push("Mango");
// console.log(fruits);

//pop() -> remove item from the end of the array
// console.log(fruits);
fruits.pop();
// console.log(fruits);

//unshift() -> to add item from the begining of the array
fruits.unshift("Orange");
// console.log(fruits);

//shift() -> it removes items from the begining 
fruits.shift();
// console.log(fruits);

//lenght -> it gets the number of items in the array
// console.log(fruits.length)

// indexOf -> it get the location/ index of the item
//  console.log(fruits.indexOf("Apple"));

//  includes() -> it checks if a value exist
// console.log(fruits.includes("Bananna"));

//splice() -> it add or remove element anywhere
let numbers = [1, 2, 3, 4, 5]
numbers.splice(2, 2)
// console.log(numbers)

// forEach() -> it loops through an array
let names = ["moses", "Victory", "Nosa"];
names.forEach(name => console.log("Hello "+name));

// Object
let student = {
    name:"phil", 
    age:12, 
    course:"Web development"
}

let car = {
    brand:"Toyota",
    model:"Camry",
    year: 2023,
    goodCondition: true
};
// console.log("my car brand is: "+ car.brand);
// console.log("my car model is: "+ car.model);
// console.log("my car year of production: "+ car.year);
// console.log("Is my car in a good condition?  "+ car.goodCondition);
// Dot vs Bracket notation
// Object.keys
// Object["keys"]

let person = {name:"joy", age:20};
// console.log(person.name);
// console.log(person["age"]);

let key = "name";
// console.log(person[key]);
let student1 = {
    "full name": "Anjola Lola"
};
// console.log(student1["full name"]);

// Object methods
let user1 = {
    name:"Moses",
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    }
};
user1.greet();