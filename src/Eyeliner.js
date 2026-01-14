// src/pages/Eyeliner.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function Eyeliner() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 27,
        name: 'Eyeliner',
        imgSrc: 'https://i.pinimg.com/736x/3d/3e/e7/3d3ee77e55e057bd9d2d5da39c55e1df.jpg', // Replace with the actual image link
        price: 12.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/3d/3e/e7/3d3ee77e55e057bd9d2d5da39c55e1df.jpg" alt="Eyeliner" className="main-image" />
     
                </div>
                <div className="product-details">
                    <h1>Eyeliner</h1>
                    <div className="rating">★★★★★ (412 Reviews)</div>
                    <p className="product-description">
                        Achieve the perfect wing with this smudge-proof liquid eyeliner.
                    </p>
                    <p className="product-price">$12.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Precise application</li>
                            <li>Smudge-proof</li>
                            <li>Quick-drying formula</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Aqua, Styrene/Acrylates Copolymer, Black Iron Oxide, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Eyeliner;
