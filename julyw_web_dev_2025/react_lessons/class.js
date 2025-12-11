// var myName = "Nosa";
// let age = 25;
// const country = "Nigeria";

const { Component } = require("react");

// age = 

// React.js its a library
// not a framework

// function add (a, b) {
//     let result = add(5 + 7);
//     console.log(result);
// }

// const add = (a, b) => a + b;
// console.log(add(5, 7));

// const person = {
//     name:"Philip",
//     greet:function () {
//         console.log("Hello "+ this.name)
//     }
// };
// person.greet();

const person = {
    name:"Philip",
    greet:  () => {
        console.log("Hello ")
    }
};
person.greet();
// a class is a blue print for creating multiple objects
// classes are templates for creating objects

class Car {
    constructor(name, year){
        this.name = name;
        this.year = year;
    }
    start (){
        console.log(`${this.name} has started`);
    }
};

const myCar = new Car("Toyota", 2020);
myCar.start();

// props
// state
// Component configuration

// js, react, vite