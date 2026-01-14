// src/pages/Primer.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function Primer() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 23,
        name: 'Primer',
        imgSrc: 'https://m.media-amazon.com/images/I/61hDwuIpNzL.jpg', // Replace with the actual image link
        price: 17.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://m.media-amazon.com/images/I/61hDwuIpNzL.jpg" alt="Primer" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Primer</h1>
                    <div className="rating">★★★★★ (423 Reviews)</div>
                    <p className="product-description">
                        A smoothing primer to create a flawless base for makeup application.
                    </p>
                    <p className="product-price">$17.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Smooths skin texture</li>
                            <li>Minimizes pores</li>
                            <li>Prolongs makeup wear</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Silicone Blend, Dimethicone, Cyclopentasiloxane, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Primer;
