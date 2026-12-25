import React from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/products/ProductList";
import Filtter from "./components/Filtter";

const App = () => {
  return (
    <div className="min-h-screen pb-20 text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Filtter />
        <ProductList />
      </main>
    </div>
  );
};

export default App;
