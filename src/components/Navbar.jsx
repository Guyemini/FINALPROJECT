import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2>🎧 Vinyl Store</h2>

      {/* Hamburger button */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* Menu */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <button>Home</button>
        <button>Products</button>
        <button>Cart</button>
      </div>
    </nav>
  );
}

export default Navbar;