// src/pages/PurifyingCleanser.js
import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function PurifyingCleanser() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 5,
        name: 'Purifying Cleanser',
        imgSrc: 'https://www.aestheticlife.com.au/cdn/shop/products/IMG_6380_800x.jpg?v=1637320573', // Replace with the actual image link
        price: 18.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://www.aestheticlife.com.au/cdn/shop/products/IMG_6380_800x.jpg?v=1637320573" alt="Purifying Cleanser" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Purifying Cleanser</h1>
                    <p className="product-price">$18.99</p>
                    <div className="rating">★★★★★ (503 Reviews)</div>
                    <p className="product-description">
                        A purifying cleanser that helps remove impurities and refreshes the skin, leaving it balanced and clear.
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
                            <li>Purifying and balancing</li>
                            <li>For combination skin</li>
                            <li>Sulfate-free</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Salicylic Acid, Witch Hazel, Green Tea Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PurifyingCleanser;
