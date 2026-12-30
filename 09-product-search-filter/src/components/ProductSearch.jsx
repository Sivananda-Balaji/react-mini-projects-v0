import { useMemo, useState } from "react";
import PRODUCTS from "../data/products.json";
import ProductList from "./ProductList";

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [showPrice, setShowPrice] = useState(true);

  const filteredProducts = useMemo(() => {
    let finalProducts = PRODUCTS;
    const normalizedSearchTeam = searchTerm.toLowerCase().trim();

    finalProducts = finalProducts.filter(
      (product) =>
        (category !== "all" ? product.category === category : true) &&
        (searchTerm !== ""
          ? product.name.toLowerCase().includes(normalizedSearchTeam)
          : true),
    );

    console.log("filtering...");
    return finalProducts;
  }, [category, searchTerm]);

  const handleClearFilter = () => {
    setCategory("all");
    setSearchTerm("");
  };
  const handleTogglePrice = () => {
    setShowPrice((prev) => !prev);
  };
  console.log("ProductSearch component rendered");

  return (
    <div>
      <h1>Product Search</h1>
      <div>
        <label htmlFor="search-product" style={{ display: "block" }}>
          Search Product
        </label>
        <input
          type="text"
          placeholder="Enter product name..."
          id="search-product"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="category" style={{ display: "block" }}>
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Audio">Audio</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>
      <div>
        <button type="button" onClick={handleClearFilter}>
          Clear Filters
        </button>
        <button type="button" onClick={handleTogglePrice}>
          {showPrice ? "Hide" : "Show"} Prices
        </button>
      </div>
      <div>
        <p>
          Showing {filteredProducts.length} of {PRODUCTS.length} products
        </p>
      </div>
      <ProductList products={filteredProducts} showPrice={showPrice} />
    </div>
  );
};

export default ProductSearch;
