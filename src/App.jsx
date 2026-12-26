import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/products/ProductList";
import Filtter from "./components/Filtter";
import products from "./Data/Products";

const App = () => {
  const [allProducts, setAllProducts] = useState(products);
  const [selectedCategory, setselectedCategory] = useState("All");

  let categories = [
    "All",
    ...new Set(allProducts.map((product) => product.category)),
  ];

  let filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory);

  const handleCategoryButton = (category) => {
    setselectedCategory(category);
    console.log(category);
    console.log(filteredProducts);
  };
  return (
    <div className="min-h-screen pb-20 text-zinc-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Filtter
          products={allProducts}
          categories={categories}
          handleCategoryButton={handleCategoryButton}
        />
        <ProductList products={filteredProducts} />
      </main>
    </div>
  );
};

export default App;
