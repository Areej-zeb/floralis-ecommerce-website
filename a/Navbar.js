import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';
import { useCart } from './CartContext';
import cartIcon from './cart.png'; // Updated path

function Navbar() {
    const [showDropdown, setShowDropdown] = useState(null);

    const handleMouseEnter = (menu) => {
        setShowDropdown(menu);
    };

    const handleMouseLeave = () => {
        setShowDropdown(null);
    };

    const { cartItems } = useCart();
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0); // Calculate total items in cart

    return (
        <header className="navbar">
            {/* Link to the main page when clicking the logo */}
            <Link to="/" className="logo-link">
                <div className="logo"></div>
            </Link>
            <nav>
                <ul className="nav-links">
                    <li onMouseEnter={() => handleMouseEnter('skincare')} onMouseLeave={handleMouseLeave}>
                        <a href="#skincare">Skincare</a>
                        {showDropdown === 'skincare' && (
                            <div className="dropdown">
                                <Link to="/cleansers">Cleansers</Link>
                                <Link to="/moisturizers">Moisturizers</Link>
                                <Link to="/serums">Serums</Link>
                                <Link to="/bodycare">Body Care</Link>
                            </div>
                        )}
                    </li>
                    <li onMouseEnter={() => handleMouseEnter('makeup')} onMouseLeave={handleMouseLeave}>
                        <a href="#makeup">Makeup</a>
                        {showDropdown === 'makeup' && (
                            <div className="dropdown">
                                <Link to="/face">Face</Link>
                                <Link to="/eyes">Eyes</Link>
                                <Link to="/lips">Lips</Link>
                            </div>
                        )}
                    </li>
                    <li onMouseEnter={() => handleMouseEnter('fragrance')} onMouseLeave={handleMouseLeave}>
                        <a href="#fragrance">Fragrance</a>
                        {showDropdown === 'fragrance' && (
                            <div className="dropdown">
                                <Link to="/product/38">Best Seller</Link>
                                <Link to="/fragrance">Fragrance</Link>
                            </div>
                        )}
                    </li>
                    <li onMouseEnter={() => handleMouseEnter('about')} onMouseLeave={handleMouseLeave}>
                        <a href="#about">About Us</a>
                        {showDropdown === 'about' && (
                            <div className="dropdown">
                                <Link to="/story">Our Story</Link>
                                <Link to="/contact">Contact Us</Link>
                                <Link to="/team">The Team</Link>
                            </div>
                        )}
                    </li>
                    <li onMouseEnter={() => handleMouseEnter('becomeamember')} onMouseLeave={handleMouseLeave}>
                        <a href="#becomeamember">Become a Member</a>
                        {showDropdown === 'becomeamember' && (
                            <div className="dropdown">
                                <Link to="/login">LogIn</Link>
                                <Link to="/signup">SignUp</Link>
                                <Link to="/employee">Employee Portal</Link>
                            </div>
                        )}
                    </li>
                </ul>
            </nav>
            {/* Cart Icon */}
            <div className="cart-icon">
                <Link to="/cart">
                    <img src={cartIcon} alt="Cart" className="cart-image" />
                    {totalItems > 0 && (
                        <span className="cart-badge">{totalItems}</span> // Cart badge displaying total items
                    )}
                </Link>
            </div>
        </header>
    );
}

export default Navbar;
