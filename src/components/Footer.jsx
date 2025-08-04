import React from 'react';
import './style.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-section contact">
        <h3>Contact Us</h3>
        <p>Email: <a href="mailto:info@example.com">info@example.com</a></p>
        <p>Phone: <a href="tel:+1234567890">+123456</a></p>
      </div>

      <div className="footer-section links">
        <h3>Quick Links</h3>
        <div className="social-icons">
          <a href="#"><img src="https://pixelbag.net/wp-content/uploads/2022/02/facebook-logo-768x768.jpg" alt="Facebook" /></a>
          <a href="#"><img src="https://download.logo.wine/logo/Twitter/Twitter-Logo.wine.png" alt="Twitter" /></a>
          <a href="#"><img src="https://tse2.mm.bing.net/th/id/OIP.2kP1YwgePjb3Ow80nOQvwAHaHw?pid=Api&P=0&h=180" alt="Instagram" /></a>
          <a href="#"><img src="https://image.pngaaa.com/708/1947708-middle.png" alt="LinkedIn" /></a>
        </div>
      </div>

      <div className="footer-section nav-buttons">
        <h3>Explore</h3>
        <button>Home</button>
        <button>Get Involved</button>
        <button>About Us</button>
        <a href="#">Privacy Policy</a>
      </div>
    </footer>
  );
};

export default Footer;
