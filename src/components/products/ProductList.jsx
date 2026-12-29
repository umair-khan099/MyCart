import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, handleAddToCart }) => {
  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          product={product}
          handleAddToCart={handleAddToCart}
          name={product.name}
          discription={product.description}
          price={product.price}
          category={product.category}
          image={product.image}
        />
      ))}
    </section>
  );
};

export default ProductList;
