
function getList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
  updateCounts();
}


function updateCounts() {
  const cartTotal = getList("cart").reduce((sum, item) => sum + item.qty, 0);
  const cartCount = document.getElementById("cart-count");
  const wishlistCount = document.getElementById("wishlist-count");

  if (cartCount) cartCount.textContent = cartTotal;
  if (wishlistCount) wishlistCount.textContent = getList("wishlist").length;
}


function createBookCard(book, note = "") {
  return `
    <a class="book-card" href="book.html?id=${encodeURIComponent(book.id)}">
      <img src="${book.image}" alt="Cover of ${book.title}" loading="lazy">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>★ ${book.rating.toFixed(1)}</p>
      ${note ? `<p>${note}</p>` : ""}
      <p class="price">€${book.price.toFixed(2)}</p>
    </a>`;
}

function showBestsellers() {
  const container = document.getElementById("bestsellers");
  if (!container) return; 

  container.innerHTML = booksData
    .filter(book => book.bestseller)
    .sort((a, b) => b.rating - a.rating) 
    .map(book => createBookCard(book))
    .join("");
}


function formatDate(text) {
  return new Date(text + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}

function showNewArrivals() {
  const container = document.getElementById("new-arrivals");
  if (!container) return;

  container.innerHTML = [...booksData]
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded)) // newest first
    .slice(0, 4)
    .map(book => createBookCard(book, "Added " + formatDate(book.dateAdded)))
    .join("");
}

showBestsellers();
showNewArrivals();
updateCounts();


window.addEventListener("pageshow", updateCounts);

if (window.jQuery) {
  $(window).on("scroll", function () {
    $(".site-header").toggleClass("scrolled", $(this).scrollTop() > 60);
  });
}


if (window.jQuery && $(".slider").length) {
  const $slider = $(".slider");
  const $track = $(".slider-track");

  function slide(direction) {
    const max = $track[0].scrollWidth - $track.outerWidth();
    let target = $track.scrollLeft() + direction * $track.outerWidth() * 0.8;


    if (direction > 0 && $track.scrollLeft() >= max - 5) target = 0;
    if (direction < 0 && $track.scrollLeft() <= 5) target = max;

    $track.stop().animate({ scrollLeft: target }, 600);
  }

  $(".slider .next").on("click", () => slide(1));
  $(".slider .prev").on("click", () => slide(-1));


  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () {
      if (!$slider.is(":hover") && !$slider[0].contains(document.activeElement)) slide(1);
    }, 4000);
  }
}