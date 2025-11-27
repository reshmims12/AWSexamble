const express = require('express');
const path = require('path');

const app = express();

// Set hbs as view engine
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Home Page' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About Page' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Page' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
