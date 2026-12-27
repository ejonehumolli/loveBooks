# LoveBooks — Online Bookstore & Catalog

A responsive client-side web application for browsing, searching and ordering books in four categories: Fiction, Nonfiction, Romance and Children.

## Project Links
- GitHub Repository: https://github.com/ejonehumolli/loveBooks
- Kanban Board: https://github.com/users/ejonehumolli/projects/1
- React Replication (Home page): https://github.com/ejonehumolli/loveBooks/tree/main/react

## Team & Mentors
- Project Lead: Ejonë Humolli
- Team Members: Arita Berisha, Ariona Olluri, Eda Cervadiku
- Mentors: Dhuratë Hyseni, Ariana Kadriu

## Pages
| Page | Features |
|---|---|
| `index.html` | Hero, bestsellers slider, categories, new arrivals |
| `catalog.html` | 60 books, search, category filters, sorting |
| `book.html` | Book details, add to cart or wishlist, reviews |
| `wishlist.html` | Saved books, move to cart, remove |
| `checkout.html` | Cart table, total, order form with validation |

## Technologies
- **HTML5:** semantic structure, forms, tables, meta descriptions and image alt text.
- **CSS3:** Flexbox, Grid, media queries, transitions, transforms and keyframe animations.
- **JavaScript:** `map`, `filter`, `reduce`, `setTimeout`, date and string handling, `localStorage`.
- **jQuery 3.7.1:** header effect, slider, catalog filtering and animations.
- **React + Vite + React Bootstrap:** separate replica of the home page using components, props and state.

## How to Run
**Main website:** open `index.html` in a browser. An internet connection is needed for jQuery and Google Fonts.

**React version** (requires Node.js):
```bash
cd react
npm install
npm run dev
```

## Folder Structure
```
loveBooks/
├── index.html
├── catalog.html
├── book.html
├── wishlist.html
├── checkout.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── catalog.css
│   ├── book.css
│   └── wishlist-checkout.css
├── js/
│   ├── book-data.js
│   ├── main.js
│   ├── catalog.js
│   ├── book-detail.js
│   ├── wishlist.js
│   └── checkout.js
├── images/
├── react/
└── README.md
```

## Data Storage
There is no backend. The cart, wishlist and reviews are saved in the browser's `localStorage`, and checkout is a demo with no real payment.

## Workflow
Each feature was developed in its own branch and merged into `main` through a pull request approved before merging.