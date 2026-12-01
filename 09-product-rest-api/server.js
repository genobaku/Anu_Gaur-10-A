const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Wireless Headphones', price: 2499, rating: 4.7, description: 'Bluetooth over-ear headphones' },
  { id: 2, name: 'Smart Watch', price: 3999, rating: 4.5, description: 'Fitness tracker and notifications' },
  { id: 3, name: 'Mechanical Keyboard', price: 2999, rating: 4.8, description: 'Compact tactile keyboard' }
];

app.get('/api/products', function (req, res) {
  res.json(products);
});

app.get('/api/products/:id', function (req, res) {
  const id = Number(req.params.id);
  const product = products.find(function (item) {
    return item.id === id;
  });

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

app.post('/api/products', function (req, res) {
  const name = req.body.name;
  const price = req.body.price;
  const rating = req.body.rating;
  const description = req.body.description;

  if (!name || price === undefined || price === '') {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const nextId = products.length > 0 ? Math.max.apply(null, products.map(function (item) { return item.id; })) + 1 : 1;

  const newProduct = {
    id: nextId,
    name: name,
    price: Number(price),
    rating: Number(rating || 4.0),
    description: description || ''
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', function (req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const existing = products[index];
  products[index] = {
    id: existing.id,
    name: req.body.name !== undefined ? req.body.name : existing.name,
    price: req.body.price !== undefined ? Number(req.body.price) : existing.price,
    rating: req.body.rating !== undefined ? Number(req.body.rating) : existing.rating,
    description: req.body.description !== undefined ? req.body.description : existing.description
  };

  res.json(products[index]);
});

app.delete('/api/products/:id', function (req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const removed = products.splice(index, 1)[0];
  res.json(removed);
});

app.listen(PORT, function () {
  console.log('Product API server running at http://localhost:' + PORT);
});
