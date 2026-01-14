// src/pages/AntiAgingSerum.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function AntiAgingSerum() {
        const { addToCart } = useCart(); // Access the `addToCart` function from the context
    
        // Product details
        const product = {
            id: 14,
            name: 'Anti Aging Serum',
            imgSrc: 'https://i.pinimg.com/736x/9c/a7/98/9ca7984e783b0d53396f795b78d4459c.jpg', // Replace with the actual image link
            price: 39.99,
        };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/9c/a7/98/9ca7984e783b0d53396f795b78d4459c.jpg" alt="Anti-Aging Serum" className="main-image" />
     
                </div>
                <div className="product-details">
                    <h1>Anti-Aging Serum</h1>
                    <div className="rating">★★★★☆</div>
                    <div className="product-price">$39.99</div>
                    <p className="product-description">
                        A revolutionary serum designed to combat signs of aging and restore youthful radiance.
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
                            <li>Firms skin</li>
                            <li>Boosts collagen</li>
                            <li>Reduces dark spots</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Peptides, Hyaluronic Acid, Vitamin C, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AntiAgingSerum;
