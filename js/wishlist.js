const wishlistContainer = document.getElementById('wishlist-container');

function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveWishlist(list) {
  localStorage.setItem('wishlist', JSON.stringify(list));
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

function resolveBook(item) {
  if (typeof item === 'string') {
    return booksData.find((b) => b.id === item) || null;
  }
  return booksData.find((b) => b.id === item.id) || item;
}

function renderWishlist() {
  updateCounts();
  const wishlist = getWishlist().map(resolveBook).filter(Boolean);

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `
      <p>Your wishlist is empty. <a href="catalog.html">Browse books</a>.</p>
    `;
    return;
  }

  wishlistContainer.innerHTML = wishlist
    .map(
      (book) => `
      <article class="book-card">
        <img src="${book.image}" alt="Cover of ${book.title}" style="width: 100%; height: 240px; object-fit: cover;">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <p><strong>$${Number(book.price).toFixed(2)}</strong></p>
        <div style="display: flex; gap: 8px; margin-top: 10px;">
          <button class="button" type="button" onclick="moveToCart('${book.id}')">Move to Cart</button>
          <button class="button" type="button" style="background: #b91c1c;" onclick="removeFromWishlist('${book.id}')">Remove</button>
        </div>
      </article>
    `
    )
    .join('');
}

function removeFromWishlist(id) {
  const updated = getWishlist().filter((item) => {
    const itemId = typeof item === 'string' ? item : item.id;
    return itemId !== id;
  });
  saveWishlist(updated);
  renderWishlist();
}

function moveToCart(id) {
  const book = booksData.find((b) => b.id === id);
  if (!book) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
      qty: 1
    });
  }

  saveCart(cart);
  removeFromWishlist(id);
}

renderWishlist();