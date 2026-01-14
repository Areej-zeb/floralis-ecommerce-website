// src/pages/Blush.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext'; 

function Blush() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 22,
        name: 'Blush',
        imgSrc: 'https://i.pinimg.com/736x/ca/e1/3e/cae13ece959d7a6325ed9a1c12b33c9b.jpg', // Replace with the actual image link
        price: 14.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/ca/e1/3e/cae13ece959d7a6325ed9a1c12b33c9b.jpg" alt="Blush" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Blush</h1>
                    <div className="rating">★★★★★ (312 Reviews)</div>
                    <p className="product-description">
                        Add a healthy flush of color to your cheeks with this silky powder blush.
                    </p>
                    <p className="product-price">$14.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Silky powder formula</li>
                            <li>Buildable intensity</li>
                            <li>Suitable for all skin types</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Mica, Titanium Dioxide, Iron Oxides, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Blush;
