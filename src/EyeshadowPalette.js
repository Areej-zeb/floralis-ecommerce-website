// src/pages/EyeshadowPalette.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function EyeshadowPalette() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 28,
        name: 'Eyeshadow Palette',
        imgSrc: 'https://i.pinimg.com/736x/24/7f/82/247f82e7bd88d4d1fa0cc0fa0916f9fe.jpg', // Replace with the actual image link
        price: 29.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/24/7f/82/247f82e7bd88d4d1fa0cc0fa0916f9fe.jpg" alt="Eyeshadow Palette" className="main-image" />
 
                </div>
                <div className="product-details">
                    <h1>Eyeshadow Palette</h1>
                    <div className="rating">★★★★★ (550 Reviews)</div>
                    <p className="product-description">
                        Create stunning looks with this versatile eyeshadow palette.
                    </p>
                    <p className="product-price">$29.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>12 shades included</li>
                            <li>Blendable and buildable</li>
                            <li>Highly pigmented</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Talc, Mica, Silica, Iron Oxides, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EyeshadowPalette;
