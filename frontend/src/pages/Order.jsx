import { useEffect, useState } from "react";
import API from "../services/api";

function Order() {

  const [orders, setOrders] = useState([]);

  const getOrders = async () => {
    try {
      const res = await API.get("/orders/vijay"); // 🔥 later dynamic
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={{
            background: "#1e293b",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "10px"
          }}>
            <h3>Order ID: {order.id}</h3>
            <p>Total: ₹{order.total}</p>
            <p>User: {order.username}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Order;