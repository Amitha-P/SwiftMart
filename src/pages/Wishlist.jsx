import "../styles/Wishlist.css";
import { useNavigate } from "react-router-dom";

function Wishlist({ wishlist, setWishlist, cart, setCart }) {
  const navigate = useNavigate();

  const removeWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const addToCart = (product) => {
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
  };

  return (
    <div className="wishlist-page">

      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="empty">
          <h2>Your Wishlist is Empty</h2>
          <button onClick={() => navigate("/home")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div className="wishlist-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

              <p>⭐ {item.rating}</p>

              <div className="buttons">

                <button
                  className="cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeWishlist(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Wishlist;