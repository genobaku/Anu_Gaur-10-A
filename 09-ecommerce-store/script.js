const e = React.createElement;
const useState = React.useState;

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', category: 'Audio', price: 2499, rating: 4.7 },
  { id: 2, name: 'Smart Watch', category: 'Wearables', price: 3999, rating: 4.5 },
  { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 2999, rating: 4.8 },
  { id: 4, name: 'USB-C Hub', category: 'Accessories', price: 1499, rating: 4.4 }
];

function StoreApp() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  function addToCart(product) {
    setCart(cart.concat(product));
  }

  function removeFromCart(index) {
    const updated = [];
    for (let i = 0; i < cart.length; i++) {
      if (i !== index) {
        updated.push(cart[i]);
      }
    }
    setCart(updated);
  }

  function handleCheckout() {
    if (cart.length === 0) {
      alert('Please add items to your cart first.');
      return;
    }

    const newOrder = {
      id: orders.length + 101,
      items: cart.length,
      total: total
    };

    setOrders(orders.concat(newOrder));
    setCart([]);
    alert('Order placed successfully. Total paid: Rs. ' + total);
  }

  return e(
    'div',
    null,
    e(
      'header',
      { className: 'header' },
      e('h1', null, 'Simple Electronics Store'),
      e(
        'div',
        { className: 'cart-bar' },
        e('span', null, 'Cart Items: ', e('strong', null, cart.length)),
        e('span', null, 'Total: ', e('strong', null, 'Rs. ' + total)),
        e('button', { onClick: handleCheckout }, 'Checkout')
      )
    ),
    e(
      'main',
      { className: 'container' },
      e(
        'section',
        null,
        e('h2', null, 'Products'),
        e(
          'div',
          { className: 'product-grid' },
          PRODUCTS.map(function (item) {
            return e(
              'div',
              { key: item.id, className: 'product-card' },
              e('span', { className: 'product-tag' }, item.category),
              e('h3', null, item.name),
              e('p', null, 'Rating: ' + item.rating + ' / 5'),
              e('strong', null, 'Rs. ' + item.price),
              e(
                'button',
                {
                  onClick: function () {
                    addToCart(item);
                  }
                },
                'Add to Cart'
              )
            );
          })
        )
      ),
      e(
        'section',
        { className: 'split' },
        e(
          'div',
          { className: 'box' },
          e('h2', null, 'Shopping Cart'),
          cart.length === 0
            ? e('p', null, 'Your cart is empty.')
            : cart.map(function (item, index) {
                return e(
                  'div',
                  { key: index, className: 'list-row' },
                  e('span', null, item.name + ' - Rs. ' + item.price),
                  e(
                    'button',
                    {
                      className: 'remove-btn',
                      onClick: function () {
                        removeFromCart(index);
                      }
                    },
                    'Remove'
                  )
                );
              })
        ),
        e(
          'div',
          { className: 'box' },
          e('h2', null, 'Orders'),
          orders.length === 0
            ? e('p', null, 'No orders placed yet.')
            : orders.map(function (order) {
                return e(
                  'div',
                  { key: order.id, className: 'list-row' },
                  e('strong', null, 'Order #' + order.id),
                  e('span', null, order.items + ' items - Rs. ' + order.total)
                );
              })
        )
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(e(StoreApp));
