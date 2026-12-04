
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer({ previous, next }) {
  return (
    <footer className="site-footer">

      <div className="site-footer-buttons">

        {previous ? (
          <Link to={previous.path} className="footer-btn">
            ← {previous.label}
          </Link>
        ) : (
          <span />
        )}

        {next ? (
          <Link to={next.path} className="footer-btn">
            {next.label} →
          </Link>
        ) : (
          <span />
        )}

      </div>

      <p className="site-footer-note">
        A LITTLE WORLD THAT WILL ALWAYS BE YOURS
      </p>

    </footer>
  );
}

export default Footer;
