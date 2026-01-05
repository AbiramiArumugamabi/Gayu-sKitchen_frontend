import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios
      .get("http://localhost:8080/api/admin/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  };

  const updateStatus = (id, status) => {
    axios
      .put(`http://localhost:8080/api/admin/orders/${id}?status=${status}`)
      .then(() => {
        alert("Order Status Updated");
        fetchOrders();
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        >
          <p><b>Order ID:</b> {order.id}</p>
          <p><b>User ID:</b> {order.userId}</p>
          <p><b>Total Amount:</b> ₹{order.totalAmount}</p>
          <p><b>Status:</b> {order.status}</p>

          <button onClick={() => updateStatus(order.id, "COOKING")}>
            Mark Cooking
          </button>

          <button
            onClick={() => updateStatus(order.id, "DELIVERED")}
            style={{ marginLeft: "10px" }}
          >
            Mark Delivered
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;
