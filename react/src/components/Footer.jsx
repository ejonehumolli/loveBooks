import Container from "react-bootstrap/Container";

const categories = ["Fiction", "Nonfiction", "Romance", "Children"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <div>
          <a className="logo" href="index.html">
            <img src="images/logo.svg" alt="" width="44" height="44" />
            LoveBooks
          </a>
          <p>Stories worth falling for.</p>
        </div>
        <nav aria-label="Categories">
          <h2>Categories</h2>
          <ul>
            {categories.map((name) => (
              <li key={name}><a href={`catalog.html?category=${name}`}>{name}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <h2>Your shopping</h2>
          <ul>
            <li><a href="catalog.html">Catalog</a></li>
            <li><a href="wishlist.html">Wishlist</a></li>
            <li><a href="checkout.html">Cart</a></li>
          </ul>
        </nav>
      </Container>
      <p className="copyright">© 2026 LoveBooks. A student project.</p>
    </footer>
  );
}