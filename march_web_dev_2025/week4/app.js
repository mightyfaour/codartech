const express = require('express');
const morgan = require('morgan');
const userRoutes = require('./users')

const app = express();

// 3rd party middleware
app.use(morgan('dev'));

app.use((req, ress) => {
    console.log(`Request Method: ${req.method} | url:${req.url}`);
    next();
});
// app.get('/', (req, res) =>res.send('Home Page'));
// app.get('/about', (req, res) =>res.send('About Page'));

app.use('/users', userRoutes);


app.listen(3000, ()=>console.log('Server running...'));