import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        setLoading(false);
        return;
      }

      setSubmitted(true);

    } catch (error) {
      alert("Server error. Please try again later.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="overlay">

        <div className="login-card">

          <h1 className="logo">Swift Mart</h1>

          <h2>Forgot Password</h2>

          {submitted ? (
            <p className="auth-info-text">
              If an account exists for <strong>{email}</strong>, a password reset
              link has been sent to that email address.
            </p>
          ) : (
            <form onSubmit={handleForgotPassword}>

              <p className="auth-info-text">
                Enter your registered email and we'll send you a link to reset
                your password.
              </p>

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Reset Link"}
              </button>

            </form>
          )}

          <p className="auth-switch-text">
            Remembered your password? <Link to="/login">Login</Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;
