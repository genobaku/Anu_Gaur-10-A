const products = [
  { id: 1, name: 'Wireless Headphones', category: 'Audio', price: 2499, rating: 4.7 },
  { id: 2, name: 'Smart Watch', category: 'Wearables', price: 3999, rating: 4.5 },
  { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 2999, rating: 4.8 },
  { id: 4, name: 'USB-C Hub', category: 'Accessories', price: 1499, rating: 4.4 }
];

let cart = [];
let orders = [];

const productGrid = document.getElementById('productGrid');
const cartList = document.getElementById('cartList');
const orderList = document.getElementById('orderList');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

function renderProducts() {
  productGrid.innerHTML = '';

  for (let i = 0; i < products.length; i++) {
    const item = products[i];
    const card = document.createElement('div');
    card.className = 'product-card';

    const tag = document.createElement('span');
    tag.className = 'product-tag';
    tag.textContent = item.category;

    const title = document.createElement('h3');
    title.textContent = item.name;

    const rating = document.createElement('p');
    rating.textContent = 'Rating: ' + item.rating + ' / 5';

    const price = document.createElement('strong');
    price.textContent = 'Rs. ' + item.price;

    const button = document.createElement('button');
    button.textContent = 'Add to Cart';
    button.addEventListener('click', function () {
      cart.push(item);
      renderCart();
    });

    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(rating);
    card.appendChild(price);
    card.appendChild(button);
    productGrid.appendChild(card);
  }
}

function renderCart() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  cartCount.textContent = cart.length;
  cartTotal.textContent = 'Rs. ' + total;

  if (cart.length === 0) {
    cartList.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  cartList.innerHTML = '';

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const row = document.createElement('div');
    row.className = 'list-row';

    const label = document.createElement('span');
    label.textContent = item.name + ' - Rs. ' + item.price;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.addEventListener('click', function () {
      cart.splice(i, 1);
      renderCart();
    });

    row.appendChild(label);
    row.appendChild(removeBtn);
    cartList.appendChild(row);
  }
}

function renderOrders() {
  if (orders.length === 0) {
    orderList.innerHTML = '<p>No orders placed yet.</p>';
    return;
  }

  orderList.innerHTML = '';

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    const row = document.createElement('div');
    row.className = 'list-row';

    const left = document.createElement('strong');
    left.textContent = 'Order #' + order.id;

    const right = document.createElement('span');
    right.textContent = order.items + ' items - Rs. ' + order.total;

    row.appendChild(left);
    row.appendChild(right);
    orderList.appendChild(row);
  }
}

checkoutBtn.addEventListener('click', function () {
  if (cart.length === 0) {
    alert('Please add items to your cart first.');
    return;
  }

  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  orders.push({
    id: orders.length + 101,
    items: cart.length,
    total: total
  });

  cart = [];
  renderCart();
  renderOrders();
  alert('Order placed successfully. Total paid: Rs. ' + total);
});

renderProducts();
renderCart();
renderOrders();
