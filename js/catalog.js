$(document).ready(function () {
  const $booksGrid = $("#books-grid");
  const $resultsCount = $("#results-count");
  const $noResults = $("#no-results");
  const $searchInput = $("#search-input");
  const $sortSelect = $("#sort-select");
  const $filterBtns = $(".filter-btn");
  const $filtersPanel = $("#filters-panel");
  const $toggleFiltersBtn = $("#toggle-filters-btn");

  let currentCategory = "All";
  let currentSearch = "";
  let currentSort = "default";

  const urlParams = new URLSearchParams(window.location.search);
  const categoryFromUrl = urlParams.get("category");

  if (categoryFromUrl) {
    currentCategory = categoryFromUrl;
    $filterBtns.removeClass("active");
    $filterBtns.each(function () {
      if (
        $(this).data("category").toLowerCase() ===
        categoryFromUrl.toLowerCase()
      ) {
        $(this).addClass("active");
        currentCategory = $(this).data("category");
      }
    });
  }

  function updateCatalog() {
    if (typeof booksData === "undefined" || !Array.isArray(booksData)) {
      $booksGrid.html("<p>Could not load booksData.</p>");
      return;
    }

    let filteredBooks = booksData.filter(function (book) {
      const matchesCategory =
        currentCategory === "All" ||
        (book.category &&
          book.category.toLowerCase() === currentCategory.toLowerCase());

      const query = currentSearch.trim().toLowerCase();
      const title = (book.title || "").toLowerCase();
      const author = (book.author || "").toLowerCase();
      const matchesSearch = title.includes(query) || author.includes(query);

      return matchesCategory && matchesSearch;
    });

    if (currentSort === "price-asc") {
      filteredBooks.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (currentSort === "price-desc") {
      filteredBooks.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (currentSort === "rating-desc") {
      filteredBooks.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    $resultsCount.text(
      `Showing ${filteredBooks.length} of ${booksData.length} books`
    );

    renderBooks(filteredBooks);
  }

  function renderBooks(books) {
    if (books.length === 0) {
      $booksGrid.hide().empty();
      $noResults.fadeIn(200);
      return;
    }

    $noResults.hide();

    const cardsHtml = books
      .map(function (book) {
        const imageSrc = book.image || book.cover || "images/placeholder.jpg";
        const priceFormatted = Number(book.price || 0).toFixed(2);
        const rating = book.rating !== undefined ? book.rating : "N/A";

        return `
          <article class="book-card">
            <a href="book.html?id=${book.id}" class="book-card-link">
              <img src="${imageSrc}" alt="${book.title}" class="book-cover" />
            </a>
            <div class="book-info">
              <span class="book-category">${book.category || ""}</span>
              <h3 class="book-title">
                <a href="book.html?id=${book.id}">${book.title}</a>
              </h3>
              <p class="book-author">by ${book.author}</p>
              <div class="book-meta">
                <span class="book-price">$${priceFormatted}</span>
                <span class="book-rating">★ ${rating}</span>
              </div>
              <a href="book.html?id=${book.id}" class="btn-view-details">
                View Details
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    $booksGrid.hide().html(cardsHtml).fadeIn(250);
  }

  $filterBtns.on("click", function () {
    $filterBtns.removeClass("active");
    $(this).addClass("active");
    currentCategory = $(this).data("category");
    updateCatalog();
  });

  $searchInput.on("input", function () {
    currentSearch = $(this).val();
    updateCatalog();
  });

  $sortSelect.on("change", function () {
    currentSort = $(this).val();
    updateCatalog();
  });

  $toggleFiltersBtn.on("click", function () {
    $filtersPanel.slideToggle(250);
  });

  updateCatalog();
});