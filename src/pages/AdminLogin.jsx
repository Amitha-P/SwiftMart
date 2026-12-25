import "../styles/AdminLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      email === "admin@swiftmart.com" &&
      password === "admin123"
    ) {

      localStorage.setItem("admin", "true");

      alert("Admin Login Successful");

      navigate("/admin/dashboard");

    } else {

      alert("Invalid Admin Credentials");

    }

  };

  return (

    <div className="admin-login">

      <form
        className="admin-card"
        onSubmit={handleLogin}
      >

        <h1>SwiftMart Admin</h1>

        <p>Login to Admin Panel</p>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button>
          Login
        </button>

      </form>

    </div>

  );

}

export default AdminLogin;