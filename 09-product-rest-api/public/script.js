const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');

async function loadProducts() {
  const response = await fetch('/api/products');
  const products = await response.json();

  if (products.length === 0) {
    productList.innerHTML = '<p>No products available.</p>';
    return;
  }

  productList.innerHTML = '';

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const row = document.createElement('div');
    row.className = 'product-row';

    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.textContent = (product.description || 'No description') + ' | Rating: ' + product.rating;

    info.appendChild(title);
    info.appendChild(desc);

    const actions = document.createElement('div');
    actions.className = 'product-actions';

    const price = document.createElement('strong');
    price.textContent = 'Rs. ' + product.price;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', async function () {
      await fetch('/api/products/' + product.id, { method: 'DELETE' });
      loadProducts();
    });

    actions.appendChild(price);
    actions.appendChild(deleteBtn);

    row.appendChild(info);
    row.appendChild(actions);
    productList.appendChild(row);
  }
}

productForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const body = {
    name: document.getElementById('name').value.trim(),
    price: document.getElementById('price').value,
    rating: document.getElementById('rating').value,
    description: document.getElementById('description').value.trim()
  };

  await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  productForm.reset();
  loadProducts();
});

loadProducts();
