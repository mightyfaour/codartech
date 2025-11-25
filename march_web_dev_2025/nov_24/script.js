// create(insert)
db.students.insertOne({
    myName : "Lateef",
    age : 25,
    class : "SS2",
    gender :  "Male"
})

db.students.insertMany([
    {name: "Joy", age: 22, class:"SS3"},
    {name: "Bola", age: 18, class:"Jss3"}
])
// READ (FIND)
db.students.find() //to get all
db.students.find({class:"ss2"}) //using filter
db.students.find({}, {name:1, class:1})

// UPDATE
db.students.updateMany(
    {name:"phil"},
    {$set: {promoted: true}}
)

// DELETE
db.students.deleteOne({name:"Bola"})
db.students.deleteMany({class:"ss3"})