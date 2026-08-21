import "../styles/Cart.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setCartItems(data.items || []);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    fetchCart();
  }, []);

  const increase = async (productId, currentQty) => {
    try {
      await fetch("http://localhost:5000/api/cart/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity: currentQty + 1 })
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const decrease = async (productId, currentQty) => {
    if (currentQty <= 1) {
      removeItem(productId);
      return;
    }
    try {
      await fetch("http://localhost:5000/api/cart/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity: currentQty - 1 })
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const removeItem = async (productId) => {
    try {
      await fetch(`http://localhost:5000/api/cart/remove/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchCart();
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + (item.productId?.price || 0) * item.quantity,
    0
  );

  if (!token) {
    return (
      <div className="cart-page">
        <h1>🛒 Shopping Cart</h1>
        <h2>Please login to view your cart</h2>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cart-page">
        <h1>🛒 Shopping Cart</h1>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty 😔</h2>
      ) : (
        <div className="cart-container">

          <div className="cart-items">

            {cartItems.map((item) => (
              <div className="cart-card" key={item.productId?._id}>

                <img src={item.productId?.image} alt={item.productId?.name} />

                <div className="cart-info">

                  <h2>{item.productId?.name}</h2>

                  <p>₹{item.productId?.price}</p>

                  <div className="quantity">

                    <button onClick={() => decrease(item.productId?._id, item.quantity)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increase(item.productId?._id, item.quantity)}>
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.productId?._id)}
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="summary">

            <h2>Order Summary</h2>

            <p>Items : {cartItems.length}</p>

            <h3>Total : ₹{total}</h3>

            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;