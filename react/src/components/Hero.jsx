import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";

export default function Hero() {
  return (
    <section className="hero">
      <Container className="hero-inner">
        <div>
          <h1>Find your next favorite book</h1>
          <p>60 books across fiction, nonfiction, romance and children’s stories.</p>
          <Button className="button" href="catalog.html">Shop now</Button>
        </div>
        <div className="hero-books">
          <img src="images/pride.jfif" alt="Cover of Pride and Prejudice" />
          <img src="images/hp1.jfif" alt="Cover of Harry Potter and the Philosopher's Stone" />
          <img src="images/little-prince.jfif" alt="Cover of The Little Prince" />
        </div>
      </Container>
    </section>
  );
}