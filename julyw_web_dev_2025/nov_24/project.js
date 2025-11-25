// Student Record
const students = new Map();
students.set(101, {myName:"Phil", class:"SS2"});
students.set(102, {myName:"Victory", class:"SS2"});
students.set(103, {myName:"Anjola", class:"SS2" });

// ATTENDANCE -using Set(no duplicate)
const attendance = new Set();

//Mark Attendance
function markAttendance(id) {
    const student = students.get(id);

    if (student?.myName) {
        attendance.add(id);
        console.log(`${student.myName} marked present.`);
    }else{
        console.log(`Student with ID ${id} not found.`);
    }
}
markAttendance(101);
markAttendance(102);
markAttendance(101);
markAttendance(500);

//Display Attendance list
console.log("\nToday's Attendance")
console.log("\nAll Students attendance:");
for (const id of attendance) {
    const {myName, class: level} = students.get(id);
    console.log(`${id} - ${myName} (${level})`);
    
}
console.log("\nAll students: ");
for (const [id, info] of students) {
    console.log(`${id} : ${info.myName} - ${info.class}`)
    
}