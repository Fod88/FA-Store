import React from "react";
import { NavLink } from "react-router-dom";
import "./footer.css";

const logo = process.env.PUBLIC_URL + "/footerLogo.png";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row footer-top pb-4">
          {/* Brand */}
          <div className="col-lg-3 col-md-6 mb-4">
            <img src={logo} alt="FA Store" className="footer-brand-logo" />
            <h4 className="footer-brand-name">
              <span className="accent">FA</span> STORE
            </h4>
            <p className="footer-tagline">
              Your one-stop shop for premium products with the best quality and services.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="fa fa-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <i className="fa fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fa fa-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fa fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 footer-col mb-4">
            <h6>Quick Links</h6>
            <ul>
              <li><i className="fa fa-angle-right"></i><NavLink to="/">Home</NavLink></li>
              <li><i className="fa fa-angle-right"></i><NavLink to="/product">Shop</NavLink></li>
              <li><i className="fa fa-angle-right"></i><NavLink to="/product">Categories</NavLink></li>
              <li><i className="fa fa-angle-right"></i><NavLink to="/about">About Us</NavLink></li>
              <li><i className="fa fa-angle-right"></i><NavLink to="/contact">Contact Us</NavLink></li>
              <li><i className="fa fa-angle-right"></i><NavLink to="/login">My Account</NavLink></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-lg-3 col-md-6 footer-col mb-4">
            <h6>Customer Service</h6>
            <ul>
              <li><i className="fa fa-angle-right"></i><a href="#!">FAQs</a></li>
              <li><i className="fa fa-angle-right"></i><a href="#!">Shipping &amp; Delivery</a></li>
              <li><i className="fa fa-angle-right"></i><a href="#!">Returns &amp; Refunds</a></li>
              <li><i className="fa fa-angle-right"></i><a href="#!">Terms &amp; Conditions</a></li>
              <li><i className="fa fa-angle-right"></i><a href="#!">Privacy Policy</a></li>
              <li><i className="fa fa-angle-right"></i><a href="#!">Track Your Order</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 footer-col mb-4">
            <h6>Contact Us</h6>
            <ul className="contact-list">
              <li>
                <i className="fa fa-map-marker"></i>
                <span>123 Main Street, New York, NY 10001, USA</span>
              </li>
              <li>
                <i className="fa fa-envelope"></i>
                <span>support@fastore.com</span>
              </li>
              <li>
                <i className="fa fa-phone"></i>
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <i className="fa fa-clock-o"></i>
                <span>Mon - Fri: 9:00 AM - 6:00 PM<br />Sat - Sun: 10:00 AM - 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container d-flex justify-content-between align-items-center flex-wrap">
          <p className="mb-0">
            &copy; {year} FA Store. All Rights Reserved. &nbsp;|&nbsp; Made with{" "}
            <i className="fa fa-heart" style={{ color: "#d4af37" }}></i> by{" "}
            <a href="https://portfolio-78aj.vercel.app/" target="_blank" rel="noreferrer">
              Fady Atef
            </a>{" "}
            <a href="https://github.com/Fod88" target="_blank" rel="noreferrer">
              <i className="fa fa-github"></i>
            </a>
          </p>
          <div className="payment-icons">
            <span className="visa"><i className="fa fa-cc-visa"></i></span>
            <span className="mc"><i className="fa fa-cc-mastercard"></i></span>
            <span className="paypal"><i className="fa fa-cc-paypal"></i></span>
            <span className="amex"><i className="fa fa-cc-amex"></i></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;