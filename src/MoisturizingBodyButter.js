// src/pages/MoisturizingBodyButter.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function MoisturizingBodyButter() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 18,
        name: 'Moisturizing Body Butter',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsIjvyaQYfHJXV9QYyKgV3nCxZ3R6RYS2Bew&s', // Replace with the actual image link
        price: 24.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsIjvyaQYfHJXV9QYyKgV3nCxZ3R6RYS2Bew&s" alt="Moisturizing Body Butter" className="main-image" />
 
                </div>
                <div className="product-details">
                    <h1>Moisturizing Body Butter</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$24.99</div>
                    <p className="product-description">
                        Luxurious body butter enriched with shea and cocoa butter to deliver intense hydration.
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
                            <li>Rich texture</li>
                            <li>Intense hydration</li>
                            <li>Long-lasting softness</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Shea Butter, Cocoa Butter, Almond Oil, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MoisturizingBodyButter;
