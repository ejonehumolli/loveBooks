import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import { useCallback, useEffect, useRef } from "react";
import { booksData } from "../data/booksData";
import BookCard from "./BookCard";

const bestsellers = booksData
  .filter((book) => book.bestseller)
  .sort((a, b) => b.rating - a.rating);

export default function BestsellersSlider() {
  const sliderRef = useRef(null);
  const trackRef = useRef(null);

  const slide = useCallback((direction) => {
    const track = trackRef.current;
    const max = track.scrollWidth - track.clientWidth;
    let target = track.scrollLeft + direction * track.clientWidth * 0.8;

    if (direction > 0 && track.scrollLeft >= max - 5) target = 0;
    if (direction < 0 && track.scrollLeft <= 5) target = max;

    track.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider.matches(":hover") && !slider.contains(document.activeElement)) slide(1);
    }, 4000);

    return () => clearInterval(timer);
  }, [slide]);

  return (
    <Container as="section" className="section" aria-labelledby="bestsellers-title">
      <h2 id="bestsellers-title">Bestsellers</h2>
      <div className="slider" ref={sliderRef}>
        <Button className="slider-button prev" type="button" aria-label="Previous books" onClick={() => slide(-1)}>‹</Button>
        <div className="slider-track" ref={trackRef}>
          {bestsellers.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
        <Button className="slider-button next" type="button" aria-label="Next books" onClick={() => slide(1)}>›</Button>
      </div>
    </Container>
  );
}