// Numbers, Dates, Intl and Timers Converting and Checking Numbers, Math and Rounding, The Remainder Operator, Numeric
// Separators, Working with BigInt, Creating Dates, Operations With Dates, Internationalizing Dates (Intl), Internationalizing
// Numbers (Intl), Timers: setTimeout and setInterval

//converting methonds using: 
// Number()
// parseInt()
// parseFloat()
//to check if a value or data is a number
// isNaN()
// Number.isFinite

// let num1 = '20';
// console.log(num1)
// console.log(Number(num1));//type casting 
// console.log(parseInt('30px'));
// console.log(parseFloat('30.5rem'));
// console.log(isNaN(num1));
// console.log(isNaN('abc'));
// console.log(Number.isFinite(num1));
// console.log(Number.isFinite(20));
// console.log(Number.isFinite('20'));

// Math and Roundimng
// Math
// Math.sqrt()
// Math.pow
// Math.random

// Rounding methods
// Math.round()
// Math.ceil()
// Math.floor()
// Math.trunc()

// console.log(Math.sqrt(25));
// console.log(Math.pow(2, 3));
// console.log(Math.random());
// console.log(Math.floor(Math.random()*10)+1);//1-10
// console.log(Math.random()*10)+1;

// console.log(Math.round(4.7));
// console.log(Math.ceil(4.2)); //round up
// console.log(Math.floor(4.9)); //round down
// console.log(Math.trunc(4.9)); //removes the decimal

// the remainder operator
// % - modulo
// console.log(10 % 3); //10/3 remainder 1
// console.log(8 % 2 === 0 ? "even":"odd");
// NUMERIC SEPARATORS
// const budget = 1_000_000_000;// easier to read 1,000,000,000
// console.log(budget);
// BigInt -> they used for integer larger than Number.MAX_SAFE_INTEGER
// const big = 123456789012345678901234567890n;
// const small = 20n;
// console.log(big + small);
//CREATE DATES
// new Date()
// new Date(year, month, day, hour, MIDIInput, sec)
// Date.now for timestamps
// const now = new Date();
// console.log(now);

// const myBirthday = new Date(2000, 4, 10);
// console.log("my birthday is "+myBirthday)

// console.log(Date.now());
//getFullYear(), getMonth(), getDate()
//setFullYear(), setMonth(), setDate()
// const date = new Date();
// console.log(date);
// console.log(date.getFullYear());
// console.log(date.getMonth());
// console.log(date.getDate());

// date.setMonth(11);
// console.log(date);
// internationalizing Date
// Intl.DateTimeFormat
// const now = new Date();
// const options = {
//     weekday: "long",
//     year: "numeric",
//     month: "long",
//     day: "numeric"
// };

// console.log(new Intl.DateTimeFormat('en-US', options).format(now));
// console.log(new Intl.DateTimeFormat('fr-FR', options).format(now));
// INTERNATIONALIZING NUMBERS
const amount = 1_234_567.89;
console.log(new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(amount));
console.log(new Intl.NumberFormat('de-DE', {style:'currency', currency:'EUR'}).format(amount));
// Timers and TimeIntervals
// setTimeout() -> Runs once after a delay
// setInterval() -> Runs repeatedly after a given interval

// setTimeout(()=> console.log("Welcom to JavaScript class", 2000));

// let count = 0;
// const timer = setInterval(()=>{
//     console.log("Timer running...:"+ count);
//     count++;
//     if (count === 5) clearInterval(timer);
// }, 1000);