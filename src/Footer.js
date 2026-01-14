// src/components/Footer.js

import React from 'react';
import { Link } from 'react-router-dom';
import './App.css'; // Assuming the footer styles are in App.css

function Footer() {
    return (
        <footer className="footer">
            <div className="subscription-banner">
                <h2>10% Off Your First Purchase</h2>
                <p>Makeup for Skincare Freaks. Get on the list for all things Floralis and 10% off your first order.</p>
                <div className="subscription-input">
                    <input type="email" placeholder="Enter your email" />
                    <button>&#10132;</button>
                </div>
            </div>

            <div className="footer-main">
                <div className="footer-links">
                    <div>
                        <h3>Shop</h3>
                        <Link to="/cleansers">Skincare</Link>
                        <Link to="/face">Makeup</Link>
                        <Link to="/fragrance">Fragrance</Link>
                    </div>
                    <div>
                        <h3>About Us</h3>
                        <Link to="/story">Our Story</Link>
                        <Link to="/team">Our Team</Link>
                    </div>
                    <div>
                        <h3>Support</h3>
                        <Link to="/contact">Contact Us</Link>
                        <Link to="/login">Account</Link>
                    </div>
                    <div>
                        <h3>Floralis</h3>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
                        <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        <Link to="/privacy">Privacy</Link> | 
                        <Link to="/terms">Terms of Service</Link> | 
                        <Link to="/accessibility">Accessibility</Link> | 
                        <Link to="/do-not-sell">Do Not Sell My Personal Information</Link> | 
                        <Link to="/return-policy">Return & Refund Policy</Link> | 
                        <Link to="/shipping-policy">Shipping Policy</Link>
                    </p>
                    <p>&copy; 2024, Floralis Cosmetics.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
