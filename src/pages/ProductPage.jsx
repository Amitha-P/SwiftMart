import "../styles/ProductPage.css";
import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function ProductPage({ cart, setCart, wishlist, setWishlist }) {
  const { category } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("popularity");
  const [products, setProducts] = useState([]);

 useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then((res) => res.json())
    .then((data) => {
      console.log("Products:", data);
      console.log("First Product:", data[0]);
      setProducts(data);
    })
    .catch((err) => console.log(err));
}, []);
  const filteredProducts = products
    .filter((item) => item.category === category)
    .slice()
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  // Add To Cart
  const addToCart = async (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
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
        body: JSON.stringify({ productId: product._id, quantity: 1 })
      });
    } catch (error) {
      console.error("Cart sync failed:", error);
    }
  };

  // Wishlist
  const toggleWishlist = (product) => {
    const exist = wishlist.find((item) => item.id === product.id);

    if (exist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <>
      <Navbar cart={cart} wishlist={wishlist} />

      <div className="product-page">

        <button className="back-btn" onClick={() => navigate("/home")}>
          ← Back
        </button>

        <div className="category-banner">

          <div className="category-banner-left">
            <h1 className="product-title">{category}</h1>
            <p>Explore the premium {category} edit</p>
          </div>

          <div className="category-banner-right">
            <span className="product-count">
              {filteredProducts.length} pieces
            </span>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: High to Low</option>
            </select>
          </div>

        </div>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((item) => {

              const deliveryOptions = [
                "Free delivery tomorrow",
                "Delivery in 2 days",
                "Get it by Friday",
                "Fast delivery available",
                "Express delivery",
              ];
              const emiOptions = [
                "EMI from ₹199/mo",
                "EMI from ₹299/mo",
                "EMI from ₹399/mo",
                "No cost EMI",
                "EMI from ₹499/mo",
              ];
              const stockOptions = [
                "Only 3 left",
                "Only 7 left",
                "In stock",
                "Limited stock",
                "Available",
              ];
              const idx = item.id % 5;
              const discount = (item.id * 7) % 40 + 10;

              return (

              <div className="product-card" key={item.id}>

                <div
                  className="image-container"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <div className="offer-badge">{discount}% OFF</div>
                  <div className="best-badge">Bestseller</div>

                  <img src={item.image} alt={item.name} />

                  <button
                    className="heart-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(item);
                    }}
                  >
                    {wishlist.find((p) => p.id === item.id) ? "❤️" : "🤍"}
                  </button>
                </div>

                <div className="product-content">

                  <h2>{item.name}</h2>
                  <p className="price">{item.price}</p>
                  <p className="rating">⭐ {item.rating}</p>

                  <div className="info-tags">
                    <span className="delivery-text">{deliveryOptions[idx]}</span>
                    <span className="emi">{emiOptions[idx]}</span>
                    <span className="stock-tag">{stockOptions[idx]}</span>
                  </div>

                  <div className="button-group">

                    <div className="action-row">
                      <button
                        className="cart-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item);
                        }}
                      >
                        Add to Cart
                      </button>

                      <button
  className="buy-btn"
  onClick={(e) => {
    e.stopPropagation();
    navigate("/buy-now", { state: { product: item, quantity: 1 } });
  }}
>
  Buy Now
</button>
                    </div>

                    <button
                      className="details-btn"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      View details →
                    </button>

                  </div>

                </div>

              </div>
              );
            })

          ) : (
            <h2 className="no-products">No products found in this edit</h2>
          )}

        </div>

      </div>
    </>
  );
}

export default ProductPage;