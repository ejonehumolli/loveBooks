import Container from "react-bootstrap/Container";
import { booksData } from "../data/booksData";
import BookCard from "./BookCard";

const formatDate = (text) =>
  new Date(`${text}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

const newest = [...booksData]
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
  .slice(0, 4);

export default function NewArrivals() {
  return (
    <Container as="section" className="section" aria-labelledby="new-title">
      <h2 id="new-title">New arrivals</h2>
      <div className="book-grid" id="new-arrivals">
        {newest.map((book) => (
          <BookCard key={book.id} book={book} note={`Added ${formatDate(book.dateAdded)}`} />
        ))}
      </div>
    </Container>
  );
}