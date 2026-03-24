import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar({ cart, setSearch }) {

  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSearch(value);   // 🔥 send to parent
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={navStyle}>

      <h2 onClick={() => navigate("/home")} style={{ color: "#22c55e", cursor: "pointer" }}>
        🛒 BusyBrains
      </h2>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={handleSearch}
        style={searchStyle}
      />

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/home" style={linkStyle}>Home</Link>
        <Link to="/cart" style={linkStyle}>Cart ({cart.length})</Link>
        <Link to="/order" style={linkStyle}>Orders</Link>

        <button onClick={logout} style={logoutStyle}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;