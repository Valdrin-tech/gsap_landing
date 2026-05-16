// Navbar.jsx
import { useState } from "react";
import { navLinks } from "../constants/index.js";

const Navbar = () => {
    const [active, setActive] = useState("Home");

    return (
        <header className="navbar-header">
            <nav className="navbar">
                {/* Logo */}
                <div className="logo-wrapper">
                    <img src="/logo.svg" alt="Apple Logo" className="logo" />
                </div>

                {/* Nav Links */}
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className={`nav-link ${
                                    active === link.label ? "active" : ""
                                }`}
                                onClick={() => setActive(link.label)}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Actions */}
                <div className="nav-actions">
                    <button className="search-btn">
                        <img src="/search.svg" alt="Search" />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;