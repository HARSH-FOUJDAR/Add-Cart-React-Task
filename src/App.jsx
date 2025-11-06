import "./App.css";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import Settings from "./components/Settings";
import Home from "./components/Home";
import ProductDetail from "./components/ProductDetail";
import BuyNow from "./components/BuyNow";
import Footer from "./components/Footer";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { CartProvider } from "./components/CartContext";  // ✅ जोड़ा गया

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>  {/* ✅ पूरा app CartContext से wrap किया */}
        <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/login-form" element={<Login />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/buynow" element={<BuyNow />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
