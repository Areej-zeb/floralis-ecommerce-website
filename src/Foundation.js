// src/pages/Foundation.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function Foundation() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 21,
        name: 'Foundation',
        imgSrc: 'https://i.pinimg.com/736x/5a/28/98/5a2898551525caa812c094a3b7aae10b.jpg', // Replace with the actual image link
        price: 19.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/5a/28/98/5a2898551525caa812c094a3b7aae10b.jpg" alt="Foundation" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Foundation</h1>
                    <div className="rating">★★★★★ (524 Reviews)</div>
                    <p className="product-description">
                        A lightweight, buildable foundation for flawless, natural coverage.
                    </p>
                    <p className="product-price">$19.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Lightweight formula</li>
                            <li>Long-lasting coverage</li>
                            <li>Available in multiple shades</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Dimethicone, Iron Oxides, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Foundation;
