const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function (req, res) {
  res.render('home', {
    title: 'Home',
    studentName: 'Anu Gaur'
  });
});

app.get('/about', function (req, res) {
  res.render('about', {
    title: 'About'
  });
});

app.get('/contact', function (req, res) {
  res.render('contact', {
    title: 'Contact'
  });
});

app.post('/contact', function (req, res) {
  const name = req.body.name || 'Guest';
  const email = req.body.email || 'Not provided';
  const message = req.body.message || '';

  res.render('result', {
    title: 'Message Submitted',
    name: name,
    email: email,
    message: message
  });
});

app.listen(PORT, function () {
  console.log('Server running at http://localhost:' + PORT);
});
