import Card from "react-bootstrap/Card";

export default function BookCard({ book, note }) {
  return (
    <Card as="a" className="book-card" href={`book.html?id=${encodeURIComponent(book.id)}`}>
      <Card.Img variant="top" src={book.image} alt={`Cover of ${book.title}`} loading="lazy" />
      <Card.Title as="h3">{book.title}</Card.Title>
      <Card.Text>{book.author}</Card.Text>
      <Card.Text>★ {book.rating.toFixed(1)}</Card.Text>
      {note && <Card.Text>{note}</Card.Text>}
      <Card.Text className="price">€{book.price.toFixed(2)}</Card.Text>
    </Card>
  );
}