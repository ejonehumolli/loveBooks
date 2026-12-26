const cartTableBody = document.getElementById('cart-table-body');
const cartTotalEl = document.getElementById('cart-total');
const form = document.getElementById('checkout-form');
const formMessage = document.getElementById('form-message');

function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCounts() {
  const wishlistCountEl = document.getElementById('wishlist-count');
  const cartCountEl = document.getElementById('cart-count');
  if (wishlistCountEl) wishlistCountEl.textContent = getWishlist().length;
  if (cartCountEl) {
    const totalQty = getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
    cartCountEl.textContent = totalQty;
  }
}

function resolveCartItem(item) {
  if (typeof item === 'string') {
    const book = booksData.find((b) => b.id === item);
    return book ? { ...book, qty: 1 } : null;
  }
  const book = booksData.find((b) => b.id === item.id);
  return book ? { ...book, qty: item.qty || 1 } : { ...item, qty: item.qty || 1 };
}

function renderCart() {
  updateCounts();
  const cart = getCart().map(resolveCartItem).filter(Boolean);

  if (cart.length === 0) {
    cartTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="padding: 20px; text-align: center;">
          Your cart is empty. <a href="catalog.html">Go to catalog</a>.
        </td>
      </tr>
    `;
    cartTotalEl.textContent = '0.00';
    return;
  }

  cartTableBody.innerHTML = cart
    .map((book) => {
      const subtotal = Number(book.price) * book.qty;
      return `
        <tr style="border-bottom: 1px solid #e5e7eb;">
          <td style="padding: 10px;">${book.title}</td>
          <td style="padding: 10px;">€${Number(book.price).toFixed(2)}</td>
          <td style="padding: 10px;">${book.qty}</td>
          <td style="padding: 10px;"><strong>€${subtotal.toFixed(2)}</strong></td>
          <td style="padding: 10px;">
            <button class="button" type="button" style="background: #b91c1c; color: #fff;" onclick="removeFromCart('${book.id}')">Remove</button>
          </td>
        </tr>
      `;
    })
    .join('');

  // Total calculation using .reduce()
  const total = cart.reduce((sum, book) => {
    return sum + Number(book.price) * book.qty;
  }, 0);

  cartTotalEl.textContent = total.toFixed(2);
}

function removeFromCart(id) {
  const updated = getCart().filter((item) => {
    const itemId = typeof item === 'string' ? item : item.id;
    return itemId !== id;
  });
  saveCart(updated);
  renderCart();
}

function clearErrors() {
  document.querySelectorAll('.error').forEach((el) => (el.textContent = ''));
  formMessage.textContent = '';
  formMessage.style.color = '';
}

function validateForm() {
  clearErrors();
  let isValid = true;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const city = document.getElementById('city').value.trim();
  const payment = document.getElementById('payment').value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 3) {
    document.getElementById('error-name').textContent = 'Please enter a valid full name (min 3 characters).';
    isValid = false;
  }
  if (!emailRegex.test(email)) {
    document.getElementById('error-email').textContent = 'Please enter a valid email address.';
    isValid = false;
  }
  if (address.length < 5) {
    document.getElementById('error-address').textContent = 'Please enter your full address.';
    isValid = false;
  }
  if (city.length < 2) {
    document.getElementById('error-city').textContent = 'Please enter your city.';
    isValid = false;
  }
  if (!payment) {
    document.getElementById('error-payment').textContent = 'Please select a payment method.';
    isValid = false;
  }

  return isValid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (getCart().length === 0) {
    formMessage.textContent = 'Your cart is empty. Add books before placing an order.';
    formMessage.style.color = '#b91c1c';
    return;
  }

  if (validateForm()) {
    formMessage.textContent = 'Order placed successfully! Thank you for shopping with LoveBooks.';
    formMessage.style.color = '#15803d';
    localStorage.removeItem('cart');
    renderCart();
    form.reset();
  } else {
    formMessage.textContent = 'Please fix the errors above and try again.';
    formMessage.style.color = '#b91c1c';
  }
});

renderCart();