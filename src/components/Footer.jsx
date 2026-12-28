import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h3>🏦 MyBank</h3>
          <p>Safe • Secure • Trusted Banking</p>
          <p>Serving customers since 2010</p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-box">
          <h3>Our Services</h3>
          <p>Savings Account</p>
          <p>Fixed Deposit</p>
          <p>Home Loan</p>
          <p>Credit Card</p>
        </div>

        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>📍 Main Road, Krishnagiri</p>
          <p>📞 7810074430</p>
          <p>✉️ support@mybank.com</p>
          <p>🕙 10 AM - 5 PM (Mon - Fri)</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MyBank | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;