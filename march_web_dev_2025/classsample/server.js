//Importing express
const express = require('express');

// creating an express app
const app = express();
app.use(express.json());
const PORT = 4000;

// define a route/
// GET Request
app.get("/", (req, res) => {
    res.send("Home Pages");
});
app.get("/about", (req, res) => {
    res.send("About Pages");
});
app.get("/contacts", (req, res) => {
    res.send("Contact  Pages");
});

// POST Request
app.post('/api/users', (req, res) =>{
    const user = req.body;
    res.send(`User ${user.name} (Age ${user.age}) added successfully`);
});

// app.get("/about", (req, res) => {
//     res.send("This is the about page")
// });
// app.get("/Users", (req, res) =>{
//     res.send("Get request: List of Users");
// });
// app.post("/Users", (req, res) =>{
//     res.send("POST request: create new Users");
// });
// app.put("/users/:id", (req, res) =>{
//     res.send("PUT request: Update user with ID"+ req.params.id);
// });
// app.delete("/users/:id", (req, res) =>{
//     res.send("DELETE request: remove user with ID" + req.params.id);
// })

// app.get('/greet', (req, res) =>{
//     const name = req.querry.name;
//     res.send(`hello ${name}, great to see you`)
// })

// /about

// Star Listening to your server
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT} or http://localhost:${PORT}`);
});