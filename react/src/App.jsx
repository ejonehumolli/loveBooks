import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BestsellersSlider from "./components/BestsellersSlider";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import Footer from "./components/Footer";

function getList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function getCounts() {
  return {
    wishlist: getList("wishlist").length,
    cart: getList("cart").reduce((sum, item) => sum + item.qty, 0)
  };
}

export default function App() {
  const [counts, setCounts] = useState(getCounts);

  useEffect(() => {
    const refresh = () => setCounts(getCounts());
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header wishlistCount={counts.wishlist} cartCount={counts.cart} />
      <main id="main">
        <Hero />
        <BestsellersSlider />
        <Categories />
        <NewArrivals />
      </main>
      <Footer />
    </>
  );
}