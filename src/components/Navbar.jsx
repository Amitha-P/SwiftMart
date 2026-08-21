import "../styles/Navbar.css";
import { useNavigate } from "react-router-dom";
import products from "../data/products";

function Navbar({
  cart = [],
  wishlist = [],
  orders = [],
  search = "",
  setSearch = () => {},
}) {
  const navigate = useNavigate();

  const suggestions =
    search.trim() === ""
      ? []
      : products.filter(
          (item) =>
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase()) ||
            (item.brand &&
              item.brand.toLowerCase().includes(search.toLowerCase()))
        );

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="logo"
        onClick={() => navigate("/home")}
      >
        <span className="logo-icon">🛒</span>

        <span className="logo-text">
          Swift <span className="mart">Mart</span>
        </span>
      </div>

      {/* Search */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button>🔍</button>

        {suggestions.length > 0 && (
          <div className="search-results">

            {suggestions.map((item) => (
              <div
                key={item.id}
                className="search-item"
                onClick={() => {
                  navigate(`/product/${item.id}`);
                  setSearch("");
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* Right Menu */}

      <div className="nav-right">

        <button
          className="nav-btn"
          onClick={() => navigate("/home")}
        >
          🏠 Home
        </button>

        <button
          className="nav-btn"
          onClick={() => navigate("/orders")}
        >
          📦 My Orders
          {orders.length > 0 && (
            <span className="badge">
              {orders.length}
            </span>
          )}
        </button>

        <button
          className="nav-btn"
          onClick={() => navigate("/wishlist")}
        >
          ❤️ Wishlist
          <span className="badge">
            {wishlist.length}
          </span>
        </button>

        <button
          className="nav-btn"
          onClick={() => navigate("/cart")}
        >
          🛒 Cart
          <span className="badge">
            {cart.length}
          </span>
        </button>

        <button
          className="logout-btn"
          onClick={() => navigate("/")}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
