// src/pages/DeepCleanGel.js
import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function DeepCleanGel() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 3,
        name: 'Deep Clean Gek',
        imgSrc: 'https://images.squarespace-cdn.com/content/v1/6209b49747283877b0885284/1673543475755-AW48HFQC1TCFCPSHEKHS/Wash+Your+Face+5.jpg?format=1500w', // Replace with the actual image link
        price: 21.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://images.squarespace-cdn.com/content/v1/6209b49747283877b0885284/1673543475755-AW48HFQC1TCFCPSHEKHS/Wash+Your+Face+5.jpg?format=1500w" alt="Deep Clean Gel" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Deep Clean Gel</h1>
                    <p className="product-price">$21.99</p>
                    <div className="rating">★★★★★ (832 Reviews)</div>
                    <p className="product-description">
                        A refreshing gel cleanser that deeply purifies and removes impurities, leaving your skin clear and refreshed.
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
                            <li>Deep cleansing action</li>
                            <li>Non-drying formula</li>
                            <li>Suitable for oily skin</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DeepCleanGel;
