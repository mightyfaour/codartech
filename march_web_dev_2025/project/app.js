const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const path = require('path');
const app = express();

// set view engine
app.use(expressLayouts);
app.set('View Engine', 'ejs');
// ........................................./
app.set('views', path.join(__dirname, 'views'));


// fake blog post
const posts = [
    {id:1, title:"Learning Express", content:"Express makes NodeJs powerfull"},
    {id:2, title:"Understanding EJS", content:"Ejs helps create dynamic HTML page"}
];

//Home Page route
app.get('/', (req, res) =>{
    res.render('home',{ posts });
});

app.get('/post/:id', (req, res)=>{
    const post = posts.find(p => p.id == req.params.id);
    if (!post) return res.send('post not found');
    res.render('post', { post });
});

app.listen(3000, ()=>console.log('server running on http://localhost:3000'));
