import "../styles/Orders.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Orders...</h2>;
  }
  return (
    <>
      <Navbar />

      <div className="orders-page">
        <h2 className="heading">My Orders</h2>

        {orders.length === 0 ? (
          <div className="empty-state">
            <p>You haven't placed any orders yet.</p>

            <button
              className="shop-btn"
              onClick={() => navigate("/home")}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-top">
                  <div>
                    <h4>
                      Order #{order._id.slice(-6).toUpperCase()}
                    </h4>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`status status-${order.status}`}
                  >
                    {order.status.toUpperCase()}
                  </span>
                </div>
                <div className="order-items">
                  {order.items.map((item) => (
                    <div
                      className="order-item"
                      key={item.productId}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                      <div>
                        <h5>{item.name}</h5>
                        <p>Qty : {item.quantity}</p>
                      </div>
                      <p className="item-price">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="order-bottom">
                  <span>Total Amount</span>
                  <span className="order-total">
                    ₹{order.totalAmount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export default Orders;