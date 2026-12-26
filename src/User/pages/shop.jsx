import React, { useState } from "react";
import SideBar from "../components/shop/sidebar";
import ProductGrids from "../components/shop/productGrids";
import { products } from "../components/shop/product";
import styles from "./shop.module.css";
import { SlidersHorizontal, X } from "lucide-react";

function Shop({
  cart,
  wishlist,
  addToCart,
  increaseQty,
  decreaseQty,
  toggleWishlist
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState(500);
  const [selectedRating, setSelectedRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedPick, setSelectedPick] = useState("all");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesPrice = product.price <= selectedPrice;
    const matchesRating = product.rating >= selectedRating;
    const matchesStock = !inStockOnly || product.inStock;

    const matchesPick =
      selectedPick === "all" ||
      (selectedPick === "bestsellers" && product.rating >= 4.5) ||
      selectedPick === "newarrivals" ||
      (selectedPick === "discounteditems" && product.price < 100);

    return (
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesStock &&
      matchesPick
    );
  });

  return (
    <main className={styles.wrapper}>
      <button
        type="button"
        className={styles.filterToggle}
      onClick={() => setMobileFiltersOpen(prev => !prev)}
        aria-expanded={mobileFiltersOpen}
      >
        {mobileFiltersOpen ? <X size={18} /> : <SlidersHorizontal size={18} />}
        {mobileFiltersOpen ? "Close Filters" : "Filters"}
      </button>

      <aside
        className={`${styles.side} ${
          mobileFiltersOpen ? styles.sideOpen : ""
        }`}
      >
        <SideBar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          selectedPick={selectedPick}
          setSelectedPick={setSelectedPick}
        />
      </aside>

      <section className={styles.cards}>
        <ProductGrids
          products={filteredProducts}
          addToCart={addToCart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          toggleWishlist={toggleWishlist}
          cart={cart}
          wishlist={wishlist}
        />
      </section>
    </main>
  );
}

export default Shop;