import React, { useState } from "react";
import "./Navbar.css";
import {Link} from 'react-router-dom';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">

            {/* Logo */}
            <div className="logo">
                MyPortfolio
            </div>

            {/* Hamburger Menu */}
            <div
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>

            {/* Nav Links */}
            <ul className={menuOpen ? "nav-links active" : "nav-links"}>
                <li><Link to="/">Home</Link></li>
                <li><Link to='/internships'>Internships</Link></li>
                <li><Link to="/certifications">Certifications</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>

        </nav>
    );
};

export default Navbar;