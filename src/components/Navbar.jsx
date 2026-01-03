import React, { useState, useEffect } from "react";
import netflixLogo from "../assets/Netflix-new-icon.png"; // your local logo
import "./Navbar.css"; // optional CSS file for better styling

function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${show && "navbar-black"}`}>
      {/* Netflix Logo */}
      <div className="logo">
        <img src={netflixLogo} alt="Netflix Logo" />
      </div>

      {/* Profile Avatar */}
      <div className="avatar">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="Profile"
        />
      </div>
    </nav>
  );
}

export default Navbar;
