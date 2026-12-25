import "../styles/AdminDashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function AdminDashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    products: 0,
    users: 0,
    orders: 0,
    revenue: 0
  });

  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await res.json();

      setStats(data.stats);
      setRecentOrders(data.recentOrders);

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="admin-dashboard">

      <h1>SwiftMart Admin Dashboard</h1>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>📦</h2>
          <h3>{stats.products}</h3>
          <p>Products</p>
        </div>

        <div className="stat-card">
          <h2>👥</h2>
          <h3>{stats.users}</h3>
          <p>Users</p>
        </div>

        <div className="stat-card">
          <h2>🛒</h2>
          <h3>{stats.orders}</h3>
          <p>Orders</p>
        </div>

        <div className="stat-card revenue">
          <h2>💰</h2>
          <h3>₹{stats.revenue}</h3>
          <p>Total Revenue</p>
        </div>

      </div>

      <h2 className="section-title">
        Quick Actions
      </h2>

      <div className="action-grid">

        <button onClick={() => navigate("/admin/add-product")}>
          ➕ Add Product
        </button>

        <button onClick={() => navigate("/admin/products")}>
          📦 Manage Products
        </button>

        <button onClick={() => navigate("/admin/orders")}>
          🛒 Manage Orders
        </button>

        <button onClick={() => navigate("/admin/users")}>
          👥 Manage Users
        </button>

      </div>

      <h2 className="section-title">
        Recent Orders
      </h2>

      <table>

        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {recentOrders.length > 0 ? (

            recentOrders.map((order) => (

              <tr key={order._id}>

                <td>{order._id.slice(-6)}</td>

                <td>
                  {order.shippingAddress?.fullName}
                </td>

                <td>
                  ₹{order.totalAmount}
                </td>

                <td className={order.status}>
                  {order.status}
                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="4">
                No Orders Found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}

export default AdminDashboard;