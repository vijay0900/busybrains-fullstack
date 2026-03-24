import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {

  const navigate = useNavigate();

  // ❌ Remove item
  const removeItem = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
  };

  // ➕ Increase quantity
  const increaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updated);
  };

  // ➖ Decrease quantity
  const decreaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updated);
  };

  // 💰 Total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{
              background: "#1e293b",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>

              {/* LEFT SIDE */}
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Qty: {item.quantity}</p>

                {/* ➕➖ Buttons */}
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => decreaseQty(item.id)}>-</button>
              </div>

              {/* RIGHT SIDE */}
              <div>
                <button onClick={() => removeItem(item.id)}>
                  Remove ❌
                </button>
              </div>

            </div>
          ))}

          {/* TOTAL */}
          <h2>Total: ₹{total}</h2>

          {/* CHECKOUT BUTTON */}
          <button
            onClick={() => navigate("/checkout")}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              fontSize: "16px"
            }}
          >
            Proceed to Checkout 🛒
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;