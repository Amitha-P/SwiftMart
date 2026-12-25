import "../styles/AddProduct.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    rating: "",
    stock: true, // true = In Stock, false = Out of Stock
    image: "",
    description: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const isValid = () => {
    return (
      form.name.trim() &&
      form.category.trim() &&
      form.price !== "" &&
      Number(form.price) > 0 &&
      form.image.trim()
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!isValid()) {
      setMessage({ type: "error", text: "Fill Name, Category, Price and Image URL." });
      return;
    }

    setSubmitting(true);

    try {
      // Note: no "id" is sent — the backend assigns the next
      // available numeric id automatically.
      const res = await fetch("http://localhost:5000/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name.trim(),
          category: form.category.trim(),
          brand: form.brand.trim(),
          price: Number(form.price),
          rating: form.rating ? Number(form.rating) : 0,
          stock: form.stock,
          image: form.image.trim(),
          description: form.description.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.message || "Failed to add product." });
        setSubmitting(false);
        return;
      }

      setMessage({ type: "success", text: `"${data.name}" added successfully!` });
      setForm({
        name: "",
        category: "",
        brand: "",
        price: "",
        rating: "",
        stock: true,
        image: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
      setMessage({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-header">
        <h1>Add New Product</h1>
        <button className="back-btn" onClick={() => navigate("/admin")}>
          ← Back to Dashboard
        </button>
      </div>

      <div className="add-product-container">

        <form className="add-product-form" onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-field">
              <label>Product Name *</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Wireless Headphones"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Category *</label>
              <input
                type="text"
                name="category"
                placeholder="e.g. Electronics"
                value={form.category}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Brand</label>
              <input
                type="text"
                name="brand"
                placeholder="e.g. Sony"
                value={form.brand}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                placeholder="1999"
                min="0"
                value={form.price}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Rating</label>
              <input
                type="number"
                name="rating"
                placeholder="4.5"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Availability</label>
              <label className="stock-toggle">
                <input
                  type="checkbox"
                  checked={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.checked })}
                />
                <span>{form.stock ? "In Stock" : "Out of Stock"}</span>
              </label>
            </div>

            <div className="form-field full-width">
              <label>Image URL *</label>
              <input
                type="text"
                name="image"
                placeholder="https://..."
                value={form.image}
                onChange={handleChange}
              />
            </div>

            <div className="form-field full-width">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Short product description..."
                rows="4"
                value={form.description}
                onChange={handleChange}
              />
            </div>

          </div>

          {form.image && (
            <div className="image-preview">
              <p>Preview:</p>
              <img src={form.image} alt="Preview" />
            </div>
          )}

          {message && (
            <div className={`form-message ${message.type}`}>{message.text}</div>
          )}

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Adding Product..." : "Add Product"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddProduct;
