// src/pages/LavenderDreams.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function LavenderDreams() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 37,
        name: 'Lavender Dreams',
        imgSrc: 'https://img.stablecog.com/insecure/1920w/aHR0cHM6Ly9iLnN0YWJsZWNvZy5jb20vZjg1Y2I0YTMtMTMwMi00MjM4LTlmNGUtMjJmMTYzMTJlMzEyLmpwZWc.webp', // Replace with the actual image link
        price: 39.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://img.stablecog.com/insecure/1920w/aHR0cHM6Ly9iLnN0YWJsZWNvZy5jb20vZjg1Y2I0YTMtMTMwMi00MjM4LTlmNGUtMjJmMTYzMTJlMzEyLmpwZWc.webp" alt="Lavender Dreams" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Lavender Dreams</h1>
                    <div className="rating">★★★★☆ (178 Reviews)</div>
                    <p className="product-description">
                        Indulge in the soothing and relaxing aroma of lavender fields.
                    </p>
                    <p className="product-price">$39.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Soothing lavender notes</li>
                            <li>Relaxing and calming</li>
                            <li>Ideal for evening wear</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Lavender Oil, Vanilla Extract, Musk, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LavenderDreams;
