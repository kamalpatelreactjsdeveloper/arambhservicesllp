import React from "react";
import Logo from "../Images/Logo.png";  // ← FIXED IMPORT
import './Header.css';
export default function Header() {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo + Title */}
        <div className="header-left">
          <img src={Logo} alt="logo" className="logo" />
          <div className="brand-full"> 
            <span className="brand-name"> ARAMBH ADVISORY </span>
            <span className="brand-name1"> SERVICES LLP </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
