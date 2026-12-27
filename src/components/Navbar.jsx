
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Properties", href: "#properties" },
    { name: "Private Viewing", href: "#private-viewing" },
    { name: "Explore 360°", href: "#virtual-tour" },
    { name: "Locations", href: "#location-map" },
    { name: "About", href: "#about" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        ESTORIA<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-contact"
        onClick={closeMenu}
      >
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
