import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col logo-col">
          <h3>Coffee<span>.</span></h3>
          <p>Slogan Company</p>
        </div>

        <div className="footer-col">
          <h4>WEEBLY THEMES</h4>
          <a href="#">PRE-SALE FAQS</a>
          <a href="#">SUBMIT A TICKET</a>
        </div>

        <div className="footer-col">
          <h4>SERVICES</h4>
          <a href="#">THEME TWEAK</a>
        </div>

        <div className="footer-col">
          <h4>SHOWCASE</h4>
          <a href="#">WIDGETKIT</a>
          <a href="#">SUPPORT</a>
        </div>

        <div className="footer-col">
          <h4>ABOUT US</h4>
          <a href="#">CONTACT US</a>
          <a href="#">AFFILIATES</a>
          <a href="#">RESOURCES</a>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <div className="social-icons">
          <a href="#">f</a>
          <a href="#">t</a>
          <a href="#">ig</a>
          <a href="#">g+</a>
        </div>

        <p>© Copyright. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;