import "../styles/Home.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Categories from "../components/Categories";

function Home({ cart, setCart, wishlist, setWishlist, orders }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      (item.brand && item.brand.toLowerCase().includes(search.toLowerCase()))
  );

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
    alert(`${product.name} added to cart`);
  };

  return (
    <div>
      <Navbar
        cart={cart}
        wishlist={wishlist}
        orders={orders}
        search={search}
        setSearch={setSearch}
      />
      <Banner />
      <Categories />
      <h2 className="heading">
        {search ? `Search Results for "${search}"` : "Trending Products"}
      </h2>
      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              className="card"
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
            >
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              {item.rating && <p className="rating">⭐ {item.rating}</p>}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state">No products found</div>
        )}
      </div>
    </div>
  );
}
export default Home;
