import React, { useEffect, useState } from "react";
import ProductList from "./components/products/ProductList";
import Filtter from "./components/Filtter";
import products from "./Data/Products";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import CartLayout from "./components/cart/CartLayout";

const App = () => {
  const [allProducts, setAllProducts] = useState(products);
  const [selectedCategory, setselectedCategory] = useState("All");
  const [searchedItemName, setSearchedItemName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  console.log(cartItems);

  const handleAddToCart = (product) => {
    console.log("product", product);
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                totalPrice: (item.quantity + 1) * item.price,
              }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1, totalPrice: product.price }];
    });
    console.log(cartItems);
  };

  const handleIncriseCartItemQuantity = (product) => {
    console.log("cartItems", product);

    setCartItems((prev) => {
      return prev?.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
              totalPrice: (item.quantity + 1) * item.price,
            }
          : item,
      );
    });
  };

  const handleDicriseCartItemQuantity = (product) => {
    console.log(product);
    setCartItems((prev) => {
      return prev.map((item) =>
        item.id === product.id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
              totalPrice: (item.quantity - 1) * item.price,
            }
          : item,
      );
    });
  };

  const removeItemFromCart = (product) => {
    console.log(product);
    setCartItems((prev) => {
      return prev.filter((item) => item.id !== product.id);
    });
  };

  //  filter - category handler
  const handleCategoryButton = (category) => {
    setselectedCategory(category);
    setShowSuggestions(false);
  };

  // filter  -  search hander
  const handleSearch = (value) => {
    setSearchedItemName(value);
    setShowSuggestions(true);
  };

  // category Options Array
  let categories = [
    "All",
    ...new Set(allProducts.map((product) => product.category)),
  ];

  // All filter logic Search And Category Wise
  let filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory);

  filteredProducts = filteredProducts.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchedItemName.toLocaleLowerCase().trim()),
  );

  const suggestions = searchedItemName.trim()
    ? filteredProducts.map((product) => product.name)
    : [];

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Routes>
      <Route path="/" element={<MainLayout cartCount={cartCount} />}>
        <Route
          index
          element={
            <>
              <Filtter
                searchedItemName={searchedItemName}
                handleSearch={handleSearch}
                products={allProducts}
                categories={categories}
                handleCategoryButton={handleCategoryButton}
                suggestions={suggestions}
                showSuggestions={showSuggestions}
                setSearchedItemName={setSearchedItemName}
              />

              <ProductList
                products={filteredProducts}
                handleAddToCart={handleAddToCart}
              />
            </>
          }
        />
        <Route
          path="/cart"
          element={
            <CartLayout
              cartItems={cartItems}
              handleIncriseCartItemQuantity={handleIncriseCartItemQuantity}
              handleDicriseCartItemQuantity={handleDicriseCartItemQuantity}
              removeItemFromCart={removeItemFromCart}
            />
          }
        />
      </Route>
    </Routes>
  );
};

export default App;

// <div className="min-h-screen pb-20 text-zinc-100">
//   <Routes>
//     <Route path="/" element={<Navbar />} />
//     <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
//       <Route
//         path="/"
//         element={
//           <Filtter
//             searchedItemName={searchedItemName}
//             handleSearch={handleSearch}
//             products={allProducts}
//             categories={categories}
//             handleCategoryButton={handleCategoryButton}
//           />
//         }
//       />

//       <Route path="/" element={<ProductList
//       products={filteredProducts}
//       handleAddToCart={handleAddToCart}
//     />} />
//     </main>
//   </Routes>
// </div>
// );
