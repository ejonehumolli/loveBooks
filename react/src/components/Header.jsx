import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useEffect, useState } from "react";

export default function Header({ wishlistCount, cartCount }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "index.html", label: "Home", current: true },
    { href: "catalog.html", label: "Catalog" },
    { href: "wishlist.html", label: `Wishlist (${wishlistCount})` },
    { href: "checkout.html", label: `Cart (${cartCount})` }
  ];

  return (
    <Navbar as="header" expand={false} className={scrolled ? "site-header scrolled" : "site-header"}>
      <Container className="header-inner">
        <Navbar.Brand className="logo" href="index.html">
          <img src="images/logo.svg" alt="" width="44" height="44" />
          LoveBooks
        </Navbar.Brand>
        <nav aria-label="Main">
          <Nav as="ul" className="nav-list">
            {links.map((link) => (
              <Nav.Item as="li" key={link.href}>
                <Nav.Link href={link.href} active={link.current} aria-current={link.current ? "page" : undefined}>
                  {link.label}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </nav>
      </Container>
    </Navbar>
  );
}