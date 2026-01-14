// src/pages/FloralEssence.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function FloralEssence() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 40,
        name: 'Floral Essence',
        imgSrc: 'https://i.pinimg.com/originals/ce/fd/d3/cefdd3f5dbf79dd7c60334ffaf5a47de.jpg', // Replace with the actual image link
        price: 44.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/originals/ce/fd/d3/cefdd3f5dbf79dd7c60334ffaf5a47de.jpg" alt="Floral Essence" className="main-image" />
   
                </div>
                <div className="product-details">
                    <h1>Floral Essence</h1>
                    <div className="rating">★★★★★ (198 Reviews)</div>
                    <p className="product-description">
                        Embrace the beauty of blooming flowers with this delightful fragrance.
                    </p>
                    <p className="product-price">$44.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Floral bouquet</li>
                            <li>Soft and feminine</li>
                            <li>Perfect for springtime</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Rose Extract, Jasmine Oil, Lily Essence, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FloralEssence;
