import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🏦 MyBank</Link>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? "✖" : "☰"}
      </button>

      <div className={open ? "nav-links show" : "nav-links"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        <Link to="/signup" className="btn-signup" onClick={() => setOpen(false)}>Open Account</Link>
      </div>
    </nav>
  );
}

export default Navbar;