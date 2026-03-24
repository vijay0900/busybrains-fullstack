import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Checkout({ cart, setCart }) {

  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("UPI");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
  try {
    console.log("🚀 Button clicked");

    if (cart.length === 0) {
      alert("Cart is empty ❌");
      return;
    }

    if (!address) {
      alert("Please enter address 📍");
      return;
    }

    const order = {
      username: "vijay",
      total: total
    };

    console.log("📦 Sending Order:", order);

    const res = await API.post("/orders", order);

    console.log("✅ Response:", res.data);

    alert("Order Placed Successfully 🎉");

    setCart([]);
    navigate("/order");

  } catch (err) {
    console.error("❌ ERROR:", err);
    alert("Order Failed ❌ Check console");
  }
};

  return (
    <div style={{
      display: "flex",
      gap: "20px",
      padding: "20px"
    }}>

      {/* LEFT SIDE */}
      <div style={{ flex: 2 }}>

        <h1>🧾 Checkout</h1>

        {/* ADDRESS */}
        <div style={{
          background: "#1e293b",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}>
          <h3>📍 Delivery Address</h3>

          <textarea
            placeholder="Enter your address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "10px"
            }}
          />
        </div>

        {/* PRODUCTS */}
        {cart.map(item => (
          <div key={item.id} style={{
            background: "#1e293b",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "10px"
          }}>
            <h3>{item.name}</h3>
            <p>₹{item.price} x {item.quantity}</p>
          </div>
        ))}

      </div>

      {/* RIGHT SIDE */}
      <div style={{
        flex: 1,
        background: "#020617",
        padding: "20px",
        borderRadius: "10px"
      }}>

        <h2>💳 Payment</h2>

        {/* PAYMENT OPTIONS */}
        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            marginTop: "10px"
          }}
        >
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Cash on Delivery</option>
        </select>

        <h3 style={{ marginTop: "20px" }}>
          Total: ₹{total}
        </h3>

        <button
          onClick={placeOrder}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            fontSize: "16px"
          }}
        >
          Place Order 🚀
        </button>

      </div>
    </div>
  );
}

export default Checkout;