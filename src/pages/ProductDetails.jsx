import "../styles/ProductDetails.css";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function ProductDetails({ cart, setCart, wishlist = [], setWishlist = () => {} }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({});
  const [isZooming, setIsZooming] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        // id, unga URL route la irundhu number ah varum (item.id use pannirukom navigate la)
        const found = data.find((item) => item.id === Number(id));
        setProduct(found);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return (
      <div className="details-page">
        <h2>Loading...</h2>
      </div>
    );
  }

  const thumbnails = [product.image, product.image, product.image, product.image];

  const isWishlisted = wishlist.find((p) => p.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: "scale(2.1)" });
  };

  const sizeMap = {
    fashion: ["S", "M", "L", "XL", "XXL"],
    shoes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
  };
  const sizes = sizeMap[product.category];

  const checkDelivery = () => {
    if (/^\d{6}$/.test(pincode)) {
      const d1 = new Date();
      d1.setDate(d1.getDate() + 3);
      const d2 = new Date();
      d2.setDate(d2.getDate() + 5);
      const fmt = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      setDeliveryMsg(`✅ Delivery between ${fmt(d1)} – ${fmt(d2)}. Free delivery on orders above ₹499.`);
    } else {
      setDeliveryMsg("⚠️ Please enter a valid 6-digit pincode.");
    }
  };

  const discount = 25;
  const oldPrice = Math.round(product.price * 1.25);
  const emiAmount = Math.round(product.price / 6);

  const offers = [
    { icon: "🏦", title: "Bank Offer", text: "10% instant discount on HDFC Bank Credit Cards, up to ₹1,500" },
    { icon: "💳", title: "No Cost EMI", text: `Avail No Cost EMI from ₹${emiAmount}/month` },
    { icon: "🎁", title: "Special Price", text: "Extra 5% off, price shown is inclusive of discount" },
    { icon: "🔄", title: "Exchange Offer", text: "Up to ₹500 off on exchange of an old product" },
  ];

  const ratingBreakdown = [
    { stars: 5, pct: 68 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 8 },
    { stars: 2, pct: 4 },
    { stars: 1, pct: 2 },
  ];

  const reviews = [
    {
      name: "Priya S.",
      verified: true,
      rating: 5,
      title: "Excellent quality, worth every rupee",
      text: "Was skeptical ordering online but this exceeded expectations. Packaging was solid and it arrived a day early.",
    },
    {
      name: "Arjun M.",
      verified: true,
      rating: 4,
      title: "Good product, minor sizing issue",
      text: "Quality is great overall. Runs slightly smaller than expected, would suggest sizing up if you're in between sizes.",
    },
    {
      name: "Kavya R.",
      verified: false,
      rating: 5,
      title: "Perfect gift choice",
      text: "Bought this as a gift and the recipient loved it. Fast delivery and the product matched the photos exactly.",
    },
  ];

  const addToCart = async () => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity }]);
    }

    alert("Added to Cart");

    // Backend la save pannunga
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ productId: product._id, quantity })
      });
    } catch (error) {
      console.error("Cart sync failed:", error);
    }
  };

  return (
    <div className="details-page">

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <p className="breadcrumb">
        Home <span className="crumb-sep">/</span>{" "}
        <span className="crumb-cat">{product.category}</span>{" "}
        <span className="crumb-sep">/</span>{" "}
        <span className="crumb-current">{product.name}</span>
      </p>

      <div className="details-container">

        <div className="left-section">

          <div className="gallery">

            <div className="thumb-col">
              {thumbnails.map((img, i) => (
                <button
                  key={i}
                  className={`thumb ${i === activeThumb ? "active" : ""}`}
                  onClick={() => setActiveThumb(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>

            <div
              className="main-image-wrap"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={thumbnails[activeThumb]}
                alt={product.name}
                className={`main-image ${isZooming ? "zoomed" : ""}`}
                style={isZooming ? zoomStyle : {}}
              />
              {!isZooming && <span className="zoom-hint">🔍 Hover to zoom</span>}
            </div>

          </div>

          <div className="action-links">
            <button className="link-btn" onClick={toggleWishlist}>
              {isWishlisted ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
            </button>
            <button
              className="link-btn"
              onClick={() => navigator.clipboard && navigator.clipboard.writeText(window.location.href)}
            >
              🔗 Share
            </button>
          </div>

          <div className="specifications">
            <h3>Specifications</h3>
            <table>
              <tbody>
                <tr><td>Brand</td><td>{product.brand || "Swift Mart"}</td></tr>
                <tr><td>Category</td><td>{product.category}</td></tr>
                <tr><td>Warranty</td><td>1 Year</td></tr>
                <tr><td>Return Policy</td><td>7 Days</td></tr>
              </tbody>
            </table>
          </div>

          <div className="features-box">
            <h3>✨ Product Features</h3>
            <ul>
              <li>🌸 Premium Quality Material</li>
              <li>💧 Water Resistant</li>
              <li>🎁 Perfect Gift Choice</li>
              <li>🛡 1 Year Warranty</li>
              <li>🚚 Free Fast Delivery</li>
            </ul>
          </div>

        </div>

        <div className="right-section">

          <h1>{product.name}</h1>

          <p className="brand">
            Brand : <span>{product.brand || "Swift Mart"}</span>
          </p>

          <button className="rating" onClick={() => setActiveTab("reviews")}>
            <span className="rating-value">{product.rating || 4.5} ★</span>
            <span className="rating-sep">|</span>
            <span className="rating-link">2,450 Ratings &amp; Reviews</span>
          </button>

          <div className="price-section">
            <span className="discount">{discount}% OFF</span>
            <h2>₹{product.price}</h2>
            <p className="old-price">₹{oldPrice}</p>
            <p className="tax-note">inclusive of all taxes</p>
          </div>

          <div className="offers-box">
            <h3>Available Offers</h3>
            <ul>
              {offers.map((o, i) => (
                <li key={i}>
                  <span className="offer-icon">{o.icon}</span>
                  <span><strong>{o.title}:</strong> {o.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {sizes && (
            <div className="size-selector">
              <h3>Select Size</h3>
              <div className="size-options">
                {sizes.map((s) => (
                  <button
                    key={s}
                    className={`size-chip ${selectedSize === s ? "active" : ""}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="delivery-check">
            <h3>Delivery Options</h3>
            <div className="pincode-row">
              <input
                type="text"
                maxLength={6}
                placeholder="Enter pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              />
              <button onClick={checkDelivery}>Check</button>
            </div>
            {deliveryMsg && <p className="delivery-msg">{deliveryMsg}</p>}
          </div>

          <p className="stock">✅ In Stock</p>

          <p className="description">
            {product.description || "Premium quality product with excellent durability and modern design. Perfect for everyday use."}
          </p>

          <div className="quantity-box">
            <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>−</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>

          <div className="button-group">
            <button className="cart-btn" onClick={addToCart}>🛒 Add to Cart</button>
            <button
  className="buy-btn"
  onClick={() => navigate("/buy-now", { state: { product, quantity } })}
>
  Buy Now
</button>
          </div>

          <div className="trust-row">
            <span>🔒 Secure Payment</span>
            <span>🔄 Easy 7-Day Returns</span>
            <span>✅ Genuine Product</span>
          </div>

          <div className="delivery">
            <h3>Delivery Details</h3>
            <p>🚚 Free Delivery within 2 Days</p>
            <p>🔄 7 Days Replacement</p>
            <p>💳 Cash on Delivery Available</p>
            <p>🔒 Secure Payment</p>
          </div>

        </div>

      </div>

      <div className="tabs-section">

        <div className="tabs-header">
          <button className={activeTab === "description" ? "active" : ""} onClick={() => setActiveTab("description")}>Description</button>
          <button className={activeTab === "specifications" ? "active" : ""} onClick={() => setActiveTab("specifications")}>Specifications</button>
          <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>Ratings &amp; Reviews</button>
        </div>

        <div className="tabs-body">

          {activeTab === "description" && (
            <p className="tab-description">
              {product.description || "Premium quality product with excellent durability and modern design."}
            </p>
          )}

          {activeTab === "specifications" && (
            <table className="tab-specs">
              <tbody>
                <tr><td>Brand</td><td>{product.brand || "Swift Mart"}</td></tr>
                <tr><td>Category</td><td>{product.category}</td></tr>
                <tr><td>Model Name</td><td>{product.name}</td></tr>
                <tr><td>Warranty</td><td>1 Year Manufacturer Warranty</td></tr>
                <tr><td>Return Policy</td><td>7 Days Replacement Only</td></tr>
              </tbody>
            </table>
          )}

          {activeTab === "reviews" && (
            <div className="reviews-section">

              <div className="rating-summary">
                <h2>{product.rating || 4.5} ★</h2>
                <p>2,450 Ratings &amp; 412 Reviews</p>

                <div className="rating-bars">
                  {ratingBreakdown.map((r) => (
                    <div className="bar-row" key={r.stars}>
                      <span>{r.stars} ★</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="bar-pct">{r.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="review-list">
                {reviews.map((r, i) => (
                  <div className="review-card" key={i}>
                    <div className="review-head">
                      <span className="review-rating">{r.rating} ★</span>
                      <span className="review-title">{r.title}</span>
                    </div>
                    <p className="review-text">{r.text}</p>
                    <p className="review-author">
                      {r.name} {r.verified && <span className="verified">✔ Verified Purchase</span>}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

      </div>

      <div className="mobile-buybar">
        <div className="mobile-price">
          <strong>₹{product.price}</strong>
          <span>{discount}% off</span>
        </div>
        <button className="cart-btn" onClick={addToCart}>Add to Cart</button>
        <button className="buy-btn" onClick={() => alert("Order Placed Successfully")}>Buy Now</button>
      </div>

    </div>
  );
}

export default ProductDetails;