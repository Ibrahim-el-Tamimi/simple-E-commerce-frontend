// import React from "react";
// // import CustomerForm from "./components/CustomerForm";
// import ProductForm from "./components/ProductForm";
// import ProductList from "./components/ProductList";
// import CartView from "./components/CartView";

// function App() {
//   return (
//     <div>
//       <h1>Simple E-Commerce</h1>
//       {/* <CustomerForm /> */}
//       <ProductForm />
//       <ProductList />
//       <CartView />
//     </div>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import History from "./pages/History";


export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/history">History</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/history" element={<History />} />

      </Routes>
    </Router>
  );
}