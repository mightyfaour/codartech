// // Array
// const language = ["JavaScript", "Python", "Java", "C#"];

// // Object
// const user = {name:"Micheal", age: 20};

// // Set
// const ids = new Set([1,2,3,4]); //(1,2,3,4)

// // Maps
// const map = new Map();
// map.set("name","Sophia");
// // String literal
// const name = "Mitchy";
// console.log("Hello "+ name);
// console.log(`Hello ${name}`);
// // StringMethods
// console.log("Codar".toLowerCase());
// console.log(
//     name.toLowerCase()
// );
// console.log("learning".includes("learn"));
// "Micheal".slice(0, 4)

// const fruits = ["apple", "bananna", "orange"];
// const [a, b, c] = fruits;// destructuring 

// console.log(a);
// const [a, , c] = fruits;

// console.log(fruits);

const user = {
    name:"Anjola",
    age:22,
    country:"Nigeria" 
};
// const { name, age } = user; //destructuriung Objects

// console.log(name, age);
// const myArr =[1,2,3];
// const urArr =[...myArr,4,5];

// console.log(urArr);
// const first = [1, 2]
// const second = [3, 4]
// const third = [first, second]
// const fourt = [...first, ...second]
// console.log(third);
// console.log(fourt);

const newUser = {...user, role:"Admin"};
console.log(newUser);