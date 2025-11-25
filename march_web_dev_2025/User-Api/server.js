const express = require("express");
const app = express();
app.use(express.json()); //middleware

let PORT = 4000;


//Dummy data array
let users = [
    {id:1, name:'Great'},
    {id:2, name:'Lateef'}
];

//Get all users
app.get("/api/users", (req, res) => {
    res.json(users);
});

//Get one user per id
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    user ? res.json(user) : res.status(404).send("user not found");
});

// POST - Add new user
app.post("/api/users", (req, res) =>{
    const newUser = {id: user.lenght + 1, name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});


app.listen(PORT, ()=> console.log(`server running on http://localhost:${PORT}`));
