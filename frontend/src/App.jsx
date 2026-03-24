import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Order from "./pages/Order";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>

      {localStorage.getItem("token") && <Navbar cart={cart} />}

      <Routes>

        {/* 🔥 DEFAULT REDIRECT */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* 🔓 PUBLIC */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 PROTECTED */}

        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <Home cart={cart} setCart={setCart} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/cart" 
          element={
            <ProtectedRoute>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute>
              <Checkout cart={cart} setCart={setCart} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/order" 
          element={
            <ProtectedRoute>
              <Order />
            </ProtectedRoute>
          } 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;