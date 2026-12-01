const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Wireless Headphones', price: 2499, rating: 4.7, description: 'Comfortable wireless audio' },
  { id: 2, name: 'Smart Watch', price: 3999, rating: 4.5, description: 'Fitness and notifications' },
  { id: 3, name: 'Mechanical Keyboard', price: 2999, rating: 4.8, description: 'Tactile and compact' }
];

app.get('/', (req, res) => res.render('index', { title: 'Full Stack Lab', products }));
app.get('/about', (req, res) => res.render('page', { title: 'About', heading: 'About this lab', text: 'A collection of HTML, CSS, JavaScript, API, and Express assignments.' }));
app.get('/contact', (req, res) => res.render('page', { title: 'Contact', heading: 'Contact', text: 'Send a message using the form below.' }));
app.post('/contact', (req, res) => res.render('page', { title: 'Message Received', heading: 'Thank you!', text: `Thanks, ${req.body.name || 'visitor'}—your message was received.` }));

app.get('/api/products', (req, res) => res.json(products));
app.get('/api/products/:id', (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  return product ? res.json(product) : res.status(404).json({ error: 'Product not found' });
});
app.post('/api/products', (req, res) => {
  const { name, price, rating, description } = req.body;
  if (!name || price === undefined) return res.status(400).json({ error: 'Name and price are required' });
  const product = { id: products.length ? Math.max(...products.map(item => item.id)) + 1 : 1, name, price: Number(price), rating: Number(rating || 0), description: description || '' };
  products.push(product);
  res.status(201).json(product);
});
app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  products[index] = { ...products[index], ...req.body, id: products[index].id, price: Number(req.body.price ?? products[index].price), rating: Number(req.body.rating ?? products[index].rating) };
  res.json(products[index]);
});
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  res.json(products.splice(index, 1)[0]);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
