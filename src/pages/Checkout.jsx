import "../styles/Checkout.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [step, setStep] = useState(1); // 1 = address, 2 = payment, 3 = success
  const [orderId, setOrderId] = useState(null);

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setCartItems(data.items || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchCart();
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.productId?.price || 0) * item.quantity,
    0
  );
  const deliveryFee = subtotal > 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const isAddressValid = () => {
    return (
      address.fullName.trim() &&
      /^\d{10}$/.test(address.phone) &&
      address.addressLine.trim() &&
      address.city.trim() &&
      address.state.trim() &&
      /^\d{6}$/.test(address.pincode)
    );
  };

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ shippingAddress: address, paymentMethod })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        setPlacing(false);
        return;
      }

      setOrderId(data._id);
      setStep(3);

    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return <div className="checkout-page"><h2>Loading...</h2></div>;
  }

  if (cartItems.length === 0 && step !== 3) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate("/home")}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      {step !== 3 && (
        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? "active" : ""}`}>
            <span className="step-num">1</span> Address
          </div>
          <div className="step-line" />
          <div className={`step ${step >= 2 ? "active" : ""}`}>
            <span className="step-num">2</span> Payment
          </div>
        </div>
      )}

      {step === 3 ? (

        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Your order has been confirmed and will be delivered soon.</p>
          <div className="order-id-box">
            Order ID: <span>{orderId}</span>
          </div>
          <div className="success-actions">
            <button className="secondary-btn" onClick={() => navigate("/orders")}>
              View Orders
            </button>
            <button className="primary-btn" onClick={() => navigate("/home")}>
              Continue Shopping
            </button>
          </div>
        </div>

      ) : (

        <div className="checkout-container">

          <div className="checkout-left">

            {step === 1 && (
              <div className="checkout-card">
                <h2>Delivery Address</h2>

                <div className="address-form">
                  <input
                    name="fullName"
                    placeholder="Full Name"
                    value={address.fullName}
                    onChange={handleAddressChange}
                  />
                  <input
                    name="phone"
                    placeholder="Phone Number"
                    maxLength={10}
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value.replace(/\D/g, "") })
                    }
                  />
                  <textarea
                    name="addressLine"
                    placeholder="Address (House no, Street, Area)"
                    value={address.addressLine}
                    onChange={handleAddressChange}
                  />
                  <div className="form-row">
                    <input
                      name="city"
                      placeholder="City"
                      value={address.city}
                      onChange={handleAddressChange}
                    />
                    <input
                      name="state"
                      placeholder="State"
                      value={address.state}
                      onChange={handleAddressChange}
                    />
                  </div>
                  <input
                    name="pincode"
                    placeholder="Pincode"
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress({ ...address, pincode: e.target.value.replace(/\D/g, "") })
                    }
                  />
                </div>

                <button
                  className="continue-btn"
                  disabled={!isAddressValid()}
                  onClick={() => setStep(2)}
                >
                  Deliver Here
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-card">
                <h2>Payment Method</h2>

                <div className="payment-options">

                  <label className={`payment-option ${paymentMethod === "COD" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "COD"}
                      onChange={() => setPaymentMethod("COD")}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💵</span>
                      <div>
                        <strong>Cash on Delivery</strong>
                        <p>Pay when your order arrives</p>
                      </div>
                    </div>
                  </label>

                  <label className={`payment-option ${paymentMethod === "ONLINE" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "ONLINE"}
                      onChange={() => setPaymentMethod("ONLINE")}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💳</span>
                      <div>
                        <strong>Pay Online</strong>
                        <p>Credit/Debit Card, UPI, Net Banking</p>
                      </div>
                    </div>
                  </label>

                </div>

                <div className="address-preview">
                  <strong>Deliver to:</strong> {address.fullName}, {address.addressLine}, {address.city}, {address.state} - {address.pincode}
                  <button className="edit-link" onClick={() => setStep(1)}>Change</button>
                </div>

                <button
                  className="continue-btn"
                  onClick={placeOrder}
                  disabled={placing}
                >
                  {placing ? "Placing Order..." : `Place Order · ₹${total}`}
                </button>
              </div>
            )}

          </div>

          <div className="checkout-right">

            <div className="summary-card">
              <h2>Order Summary</h2>

              <div className="summary-items">
                {cartItems.map((item) => (
                  <div className="summary-item" key={item.productId?._id}>
                    <img src={item.productId?.image} alt={item.productId?.name} />
                    <div className="summary-item-info">
                      <p className="item-name">{item.productId?.name}</p>
                      <p className="item-qty">Qty: {item.quantity}</p>
                    </div>
                    <p className="item-price">₹{item.productId?.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="price-row">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? "free-text" : ""}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="price-row total-row">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Checkout;
