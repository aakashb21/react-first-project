import React, { useState } from 'react';
import './Header.css'; // Importing CSS for styling

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };


    return (
        <header>
            <h1 style={{color: 'red'}}>Zommatino</h1>
            <button className="burger-menu" onClick={toggleMenu}>
                ☰
            </button>
            <nav className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
                <a href="#home">Home</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    )
} 