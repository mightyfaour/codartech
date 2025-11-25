// OR ASSIGNMENT OPERATOR
// let myName = "";
// myName||= "Guest";
// console.log(myName);
// AND ASSIGNMENT OPERATOR
// let isLoggedIn = true;
// isLoggedIn &&= "User123";
// console.log(isLoggedIn);

// NULLISH ASSIGNMENT OPERATOR
// let age;
// age ??= 18;
// console.log(age)
// const colors = ["red", "blue", "green"]; 
// for (const color of colors){
//     console.log(color);
// }
// for (let index = 0; index < colors.length; index++) {
//     const element = colors[index];
//     console.log(element)
    
// }
// Enhanced Object literals

// property shorthand
// let myName = "Victory";
// let age = 24;
// const user = {myName, age};
// console.log(user);

// method shorthand
// const person = {
//     speak() {
//         console.log("Hello Victory")
//     }
// }
// computed property names
// let field = "score";
// const Student = {
//     [field] : 95
// };
// console.log(Student.score);
// console.log(Student?score);
// const user = {
//     myName : "Anjola",
//     age: 25
// };
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));
// for (const [key, value] of Object.entries(user)) {
//     console.log(`${key}:${value}`);
// }
const items = new Set(["apple", "bannan", "apple"]);
console.log(items)
items.add("Orange");
items.add("Grape");
console.log(items)

const map = new Map();

map.set("myName", "Sarah");
map.set(1, "Number key");
map.set(true, "boolean key");
console.log(map.get("myName"));
console.log(map.size)

const map2 = new Map([
    ["myName", "Sarah"],
    [1, "Number key"],
    [true, "boolean key"]
]);

for (const [key, value] of map2) {
    console.log(`(2) ${key}:${value}`);
    
}