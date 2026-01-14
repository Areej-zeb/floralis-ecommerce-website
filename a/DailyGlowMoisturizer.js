// src/pages/DailyGlowMoisturizer.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function DailyGlowMoisturizer() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 7,
        name: 'Daily Glow Moisturizer',
        imgSrc: 'https://img.freepik.com/premium-photo/antiage-beauty-face-moisturizer-cream-sensitive-skin-luxury-spa-cosmetic-clean-skincare-brand-product-as-holiday-gift_360074-32515.jpg', // Replace with the actual image link
        price: 24.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://img.freepik.com/premium-photo/antiage-beauty-face-moisturizer-cream-sensitive-skin-luxury-spa-cosmetic-clean-skincare-brand-product-as-holiday-gift_360074-32515.jpg" alt="Daily Glow Moisturizer" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Daily Glow Moisturizer</h1>
                    <div className="rating">★★★★☆</div>
                    <div className="product-price">$24.99</div>
                    <p className="product-description">
                        A lightweight moisturizer designed for daily use, giving you a radiant glow every day.
                    </p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Boosts radiance</li>
                            <li>Perfect for all skin types</li>
                            <li>Non-greasy formula</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Vitamin C, Aloe Vera, Green Tea Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DailyGlowMoisturizer;
