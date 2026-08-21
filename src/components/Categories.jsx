import "../styles/Categories.css";
import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Fashion",
      icon: "👕",
      path: "fashion",
    },
    {
      name: "Shoes",
      icon: "👟",
      path: "shoes",
    },
    {
      name: "Mobiles",
      icon: "📱",
      path: "mobiles",
    },
    {
      name: "Laptops",
      icon: "💻",
      path: "laptops",
    },
    {
      name: "Watches",
      icon: "⌚",
      path: "watches",
    },
    {
      name: "Electronics",
      icon: "🎧",
      path: "electronics",
    },
    {
      name: "Beauty",
      icon: "💄",
      path: "beauty",
    },
    {
      name: "Bags",
      icon: "👜",
      path: "bags",
    },
    {
      name: "Home",
      icon: "🏠",
      path: "home",
    },
    {
      name: "Toys",
      icon: "🧸",
      path: "toys",
    },
    {
      name: "Books",
      icon: "📚",
      path: "books",
    },
    {
      name: "Sports",
      icon: "⚽",
      path: "sports",
    },
  ];

  return (
    <div className="category-section">

      <h2 className="section-title">
        Shop by Category
      </h2>

      <div className="categories">

        {categories.map((item) => (
          <div
            key={item.path}
            className="category-card"
            onClick={() =>
              navigate(`/products/${item.path}`)
            }
          >
            <div className="category-icon">
              {item.icon}
            </div>

            <h3>{item.name}</h3>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Categories;