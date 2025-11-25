const express = require("express");
const expressLayouts = require("express-ejs-layouts")
const app = express();

app.use(expressLayouts);
app.set('view engine', 'ejs');

// set EJS as a view engine
app.set("View Engine", "ejs");

// Route
app.get("/", (req, res) =>{
    const user = {name:"John Doe", role:"Student"};
    res.render('index',{ user });
});
app.get('/profile', (req, res) =>{
    res.render('profile', { name: 'philip', role:'Engineer'});
});

app.listen(4000, ()=>console.log(`Server running on http://localhost:4000`));

