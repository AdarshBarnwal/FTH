import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import Logo2 from "../../assets/Logo2.png"
import Logo from "../../assets/Logo.png"
import ResearchInsights from "../Reasearch/Research";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="nav-logo">
        <a href="/">
          <img src={Logo2} alt="NITI Logo" className="logo-img" />
        </a>
        <img src={Logo} alt="FTH Logo" className="logo-img" />
      </div>

      <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li>
          <Link to="/initiative">Initiative</Link>
        </li>
        <li>
          <Link to="/research">Research & Insights</Link>
        </li>
        <li>
          <a href="#event">Events</a>
        </li>
        <li>
          <a href="#">Team</a>
        </li>
        <li>
          <a href="#">About Us</a>
        </li>
      </ul>

      <li className={`social-icons ${isOpen ? "active" : ""}`}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
          <FaYoutube />
        </a>
      </li>
    </nav>
  );
}

export default Navbar;
