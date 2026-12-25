
import "../styles/Cart.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const fetchCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateCart = (updatedItems) => {
    localStorage.setItem("cart", JSON.stringify(updatedItems));
    setCartItems(updatedItems);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increase = (id) => {
    const updated = cartItems.map((item) =>
      item.id === id || item._id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    updateCart(updated);
  };

  const decrease = (id) => {
    const updated = cartItems
      .map((item) =>
        item.id === id || item._id === id
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updated);
  };

  const removeItem = (id) => {
    const updated = cartItems.filter(
      (item) => item.id !== id && item._id !== id
    );
    updateCart(updated);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">
      <h1>🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty 😔</h2>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id || item._id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h2>{item.name}</h2>
                  <p>₹{item.price}</p>

                  <div className="quantity">
                    <button onClick={() => decrease(item.id || item._id)}>
                      -
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button onClick={() => increase(item.id || item._id)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id || item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="summary">
            <h2>Order Summary</h2>
            <p>Items: {cartItems.length}</p>
            <h3>Total: ₹{total}</h3>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;