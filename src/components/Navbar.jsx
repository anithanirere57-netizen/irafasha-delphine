import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/about", label: "About", icon: "📋" },
    { path: "/team", label: "Team", icon: "👥" },
    { path: "/contact", label: "Contact", icon: "📞" },
    { path: "/register", label: "Register", icon: "📝" },
    { path: "/login", label: "Login", icon: "🔑" },
  ];

  return (
    <nav className={`navbar ${isMenuOpen ? 'open' : ''}`}>
      <Link to="/" className="navbar-logo">
        <span className="navbar-logo-icon">M</span>
        MUSANZE
      </Link>
      
      <button 
        className={`hamburger-menu ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
