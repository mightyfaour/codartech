const student = {
    myName : "Anjola",
    age : 22,
    scores : [90, 85, 88],
    address : {city: "Lagos", country:"Nigeria"}
};

//Destructuring
const {myName, address:{city}} = student;

// Spread
const newScores = [...student.scores, 95];

// Rest 
const [first, ...others] = newScores;

// Nullish
const level = student.level ?? "Not Assigned";

console.log(student, myName, newScores, others, level);