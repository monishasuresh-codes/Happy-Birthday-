
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="site-navbar">
      <Link to="/" className="site-logo">
        A Place Called You.
      </Link>

      
    </header>
  );
}

export default Navbar;
