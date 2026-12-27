// Catalog page: render, filter, search and sort the books in booksData
$(function () {
  if (typeof booksData === "undefined") {
    $("#results-count").text("Book data did not load. Check js/book-data.js.");
    return;
  }

  const categories = ["All", "Fiction", "Nonfiction", "Romance", "Children"];

  // Read ?category=... (used by the Home page category cards)
  const requested = new URLSearchParams(window.location.search).get("category") || "";

  const state = {
    category: categories.find(c => c.toLowerCase() === requested.toLowerCase()) || "All",
    search: "",
    sort: "default"
  };

  const $grid = $("#books-grid");
  const $count = $("#results-count");
  const $filterButtons = $("#filters-panel .filter-btn");

  function getVisibleBooks() {
    const query = state.search.trim().toLowerCase();

    const result = booksData.filter(book => {
      const inCategory = state.category === "All" ||
        book.category.toLowerCase() === state.category.toLowerCase();
      const matches = book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);
      return inCategory && matches;
    });

    // filter() returns a new array, so sorting never changes booksData
    const sorters = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "rating-desc": (a, b) => b.rating - a.rating
    };
    if (sorters[state.sort]) result.sort(sorters[state.sort]);

    return result;
  }

  function render() {
    const books = getVisibleBooks();

    $filterButtons.each(function () {
      const active = $(this).data("category") === state.category;
      $(this).toggleClass("active", active).attr("aria-pressed", active);
    });

    $count.text(`Showing ${books.length} of ${booksData.length} books`);
    $("#no-results").toggle(books.length === 0);

    const cardsHtml = books.map(book => createBookCard(book)).join("");
    $grid.stop(true, true).hide().html(cardsHtml).fadeIn(300);
  }

  $filterButtons.on("click", function () {
    state.category = $(this).data("category");
    render();
  });

  $("#search-input").on("input", function () {
    state.search = $(this).val();
    render();
  });

  $("#sort-select").on("change", function () {
    state.sort = $(this).val();
    render();
  });

  $("#toggle-filters-btn").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $("#filters-panel").stop(true, true).slideToggle(200);
  });

  render();
});
