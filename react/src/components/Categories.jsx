import Container from "react-bootstrap/Container";

const categories = [
  { name: "Fiction", text: "Magic, mystery and classics" },
  { name: "Nonfiction", text: "Ideas, habits and true stories" },
  { name: "Romance", text: "Love stories old and new" },
  { name: "Children", text: "Adventures for young readers" }
];

export default function Categories() {
  return (
    <Container as="section" className="section" aria-labelledby="categories-title">
      <h2 id="categories-title">Browse by category</h2>
      <ul className="category-grid">
        {categories.map((category) => (
          <li key={category.name}>
            <a href={`catalog.html?category=${category.name}`}>
              <h3>{category.name}</h3>
              <p>{category.text}</p>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}