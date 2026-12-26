const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");
const book = booksData.find((item) => item.id === bookId);

const detailContainer = document.getElementById("book-detail");
const reviewsSection = document.getElementById("reviews-section");

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showMessage(elementId, text, type = "success") {
  const box = document.getElementById(elementId);
  if (!box) return;

  box.textContent = text;
  box.className = `feedback-msg ${type}`;
  box.style.display = "block";

  clearTimeout(box.hideTimer);
  box.hideTimer = setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

if (!book) {
  if (detailContainer) {
    detailContainer.innerHTML = `
      <div class="book-not-found">
        <h2>Book not found</h2>
        <p>We couldn't find the book you are looking for.</p>
        <a href="catalog.html" class="btn">Back to Catalog</a>
      </div>
    `;
  }
  if (reviewsSection) {
    reviewsSection.style.display = "none";
  }
} else {
  document.title = `${book.title} - LoveBooks`;

  const formattedDate =
    typeof formatDate === "function"
      ? formatDate(book.dateAdded)
      : book.dateAdded;

  if (detailContainer) {
    detailContainer.innerHTML = `
      <div class="book-detail-card">
        <div class="book-detail-image">
          <img src="${book.image}" alt="Cover of ${book.title}">
        </div>
        <div class="book-detail-info">
          <span class="book-category">${book.category}</span>
          <h1>${book.title}</h1>
          <p class="book-author">by <strong>${book.author}</strong></p>
          <p class="book-rating">★ ${book.rating.toFixed(1)} / 5.0</p>
          <p class="book-price">€${book.price.toFixed(2)}</p>
          <p class="book-description">${book.description}</p>

          <ul class="book-meta">
            <li><strong>Pages:</strong> ${book.pages}</li>
            <li><strong>Date Added:</strong> ${formattedDate}</li>
            <li><strong>Category:</strong> ${book.category}</li>
          </ul>

          <div class="book-actions">
            <button id="add-to-cart-btn" class="btn btn-primary" type="button">Add to Cart</button>
            <button id="add-to-wishlist-btn" class="btn btn-secondary" type="button">Add to Wishlist</button>
          </div>

          <div id="action-message" class="feedback-msg" style="display: none;" aria-live="polite"></div>
        </div>
      </div>
    `;
  }

  const addToCartBtn = document.getElementById("add-to-cart-btn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const cart = getList("cart");
      const existingItem = cart.find((item) => item.id === book.id);

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ id: book.id, qty: 1 });
      }

      saveList("cart", cart);
      showMessage("action-message", `"${book.title}" was added to your cart!`, "success");
    });
  }

  const addToWishlistBtn = document.getElementById("add-to-wishlist-btn");
  if (addToWishlistBtn) {
    addToWishlistBtn.addEventListener("click", () => {
      const wishlist = getList("wishlist");

      if (wishlist.includes(book.id)) {
        showMessage("action-message", `"${book.title}" is already in your wishlist.`, "info");
        return;
      }

      wishlist.push(book.id);
      saveList("wishlist", wishlist);
      showMessage("action-message", `"${book.title}" was added to your wishlist!`, "success");
    });
  }

  const REVIEWS_KEY = "bookReviews";
  const reviewForm = document.getElementById("review-form");
  const reviewsList = document.getElementById("reviews-list");

  function getAllReviews() {
    try {
      const data = JSON.parse(localStorage.getItem(REVIEWS_KEY));
      return data && typeof data === "object" ? data : {};
    } catch (error) {
      return {};
    }
  }

  function renderReviews() {
    if (!reviewsList) return;
    const allReviews = getAllReviews();
    const bookReviews = Array.isArray(allReviews[book.id]) ? allReviews[book.id] : [];

    if (bookReviews.length === 0) {
      reviewsList.innerHTML = `<p class="no-reviews">No reviews yet. Be the first to share your thoughts!</p>`;
      return;
    }

    reviewsList.innerHTML = bookReviews
      .map(
        (rev) => `
        <article class="review-item">
          <div class="review-header">
            <strong>${escapeHTML(rev.name)}</strong>
            <span class="review-rating">${"★".repeat(Number(rev.rating))} (${rev.rating}/5)</span>
          </div>
          <p class="review-date">${rev.date}</p>
          <p class="review-text">${escapeHTML(rev.comment)}</p>
        </article>
      `
      )
      .join("");
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("reviewer-name");
      const ratingInput = document.getElementById("reviewer-rating");
      const commentInput = document.getElementById("reviewer-comment");

      const name = nameInput.value.trim();
      const rating = ratingInput.value;
      const comment = commentInput.value.trim();

      if (!name || !rating || !comment) {
        showMessage("review-message", "Please fill in your name, rating, and comment.", "error");
        return;
      }

      if (comment.length < 5) {
        showMessage("review-message", "Comment must be at least 5 characters long.", "error");
        return;
      }

      const newReview = {
        name,
        rating: Number(rating),
        comment,
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric"
        })
      };

      const allReviews = getAllReviews();
      if (!Array.isArray(allReviews[book.id])) {
        allReviews[book.id] = [];
      }
      allReviews[book.id].unshift(newReview);
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviews));

      reviewForm.reset();
      renderReviews();
      showMessage("review-message", "Thank you! Your review has been saved.", "success");
    });
  }

  renderReviews();
}