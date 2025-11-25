// // Rest syntax collects remaining values into an Array.
// // REST IN ARRAY
// const [a, b, ...others] = [1,2,3,4,5]
// console.log(others)

// // REST IN OBJECT
// const { myName, ...info } = {
//     myName :"Micheal",
//     age: 22,
//     country: "Nigeria"
// }
// console.log(info)
// // REST IN FUNCTION
// function sum(...nums){
//     return nums.reduce((a,b) => a+b, 0)
// }

// sum(1, 2, 3, 4);
// console.log(sum(1, 2, 3, 4))

// SHORT CIRCUITING (&& and ||) and gate and or gate
    // A   |   B  |  &&     |   ||
    // 0    |   0  |    0   |   0
    //0     |   1   |   0   |   1
    //1     |   0   |   0   |   1
    //1     |   1   |   1   |   1

// console.log(""||"guest") //OR GATE


// console.log(1 && "Hello") //AND GATE

// user.isAdmin && console.log("welcome Admin");
// NULLISH COALESCING OPERATOR (??)
// it returns the right hand value only if the left hand value is null or undefined
let age = null;
console.log(age ?? 18)

// diff btwn || and ??
// 0 || 10 -> 10 (bcoz 0 is falsy)
// 0 ?? 10 -> 0 (bcoz 0 is not null/undefined)

