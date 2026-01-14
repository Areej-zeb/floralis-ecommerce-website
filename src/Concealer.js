// src/pages/Concealer.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function Concealer() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 24,
        name: 'Concealer',
        imgSrc: 'https://images.asos-media.com/products/milk-makeup-future-fluid-all-over-cream-concealer/205266339-4?$n_640w$&wid=513&fit=constrain', // Replace with the actual image link
        price: 16.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://images.asos-media.com/products/milk-makeup-future-fluid-all-over-cream-concealer/205266339-4?$n_640w$&wid=513&fit=constrain" alt="Concealer" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Concealer</h1>
                    <div className="rating">★★★★★ (298 Reviews)</div>
                    <p className="product-description">
                        A full-coverage concealer to brighten under-eyes and hide imperfections.
                    </p>
                    <p className="product-price">$16.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Full coverage</li>
                            <li>Creamy formula</li>
                            <li>Non-cakey finish</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Titanium Dioxide, Glycerin, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Concealer;
