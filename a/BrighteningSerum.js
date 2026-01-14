// src/pages/BrighteningSerum.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext'; 

function BrighteningSerum() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 15,
        name: 'Brightening Serum',
        imgSrc: 'https://i.pinimg.com/originals/40/ae/0f/40ae0f08451a0e6c78f1e30487902d36.jpg', // Replace with the actual image link
        price: 32.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/originals/40/ae/0f/40ae0f08451a0e6c78f1e30487902d36.jpg" alt="Brightening Serum" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Brightening Serum</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$32.99</div>
                    <p className="product-description">
                        A serum that enhances skin radiance, reduces dark spots, and evens out your complexion.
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
                            <li>Reduces dark spots</li>
                            <li>Enhances radiance</li>
                            <li>Hydrating formula</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Vitamin C, Arbutin, Licorice Root Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BrighteningSerum;
