
import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <h3>Join the List</h3>

          <p>
            Early access, private sales, and the latest from our
            studio, straight to your inbox.
          </p>

          <form className="newsletter-form">
            <label>Email address *</label>

            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <div className="newsletter-checkbox">
              <input type="checkbox" id="marketing" />
              <label htmlFor="marketing">
                Yes, I agree to receive marketing emails. *
              </label>
            </div>

            <button type="submit">Join Now</button>
          </form>
        </div>

        {/* Shop Links */}
        <div className="footer-column">
          <h3>Shop</h3>
          <a href="/products">All Products</a>
          <a href="/women">Women</a>
          <a href="/men">Men</a>
          <a href="/accessories">Accessories</a>
        </div>

        {/* Help Links */}
        <div className="footer-column">
          <h3>Help</h3>
          <a href="/contact">Contact Us</a>
          <a href="/shipping">Shipping & Returns</a>
          <a href="/faq">FAQ</a>
        </div>

        {/* Legal Links */}
        <div className="footer-column">
          <h3>Legal</h3>
          <a href="/terms">Terms & Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/refund">Refund Policy</a>
          <a href="/accessibility">Accessibility Statement</a>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
