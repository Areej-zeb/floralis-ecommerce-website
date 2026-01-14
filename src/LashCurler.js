// src/pages/LashCurler.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function LashCurler() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 30,
        name: 'Lash Curler',
        imgSrc: 'https://i.pinimg.com/736x/e2/0c/bc/e20cbce49ad7bac983ee0d73b9c8205c.jpg', // Replace with the actual image link
        price: 8.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/e2/0c/bc/e20cbce49ad7bac983ee0d73b9c8205c.jpg" alt="Lash Curler" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Lash Curler</h1>
                    <div className="rating">★★★★★ (180 Reviews)</div>
                    <p className="product-description">
                        Achieve perfectly curled lashes with this ergonomic lash curler.
                    </p>
                    <p className="product-price">$8.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Ergonomic grip</li>
                            <li>Gentle on lashes</li>
                            <li>Durable design</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Materials</h3>
                        <p>Stainless Steel, Silicone Pads, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LashCurler;
