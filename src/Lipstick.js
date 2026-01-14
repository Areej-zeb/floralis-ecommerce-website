// src/pages/Lipstick.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function Lipstick() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 31,
        name: 'Lipstick',
        imgSrc: 'https://www.heygirl.pk/cdn/shop/products/charlotte_tilbury_lipstick_pillow_talk_medium_71af06c0-4ecb-48cd-9f50-5df8188d28f1.jpg?v=1652778829&width=1920', // Replace with the actual image link
        price: 14.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://www.heygirl.pk/cdn/shop/products/charlotte_tilbury_lipstick_pillow_talk_medium_71af06c0-4ecb-48cd-9f50-5df8188d28f1.jpg?v=1652778829&width=1920" alt="Lipstick" className="main-image" />
    
                </div>
                <div className="product-details">
                    <h1>Lipstick</h1>
                    <div className="rating">★★★★★ (153 Reviews)</div>
                    <p className="product-description">
                        Long-lasting and highly pigmented lipstick for every occasion.
                    </p>
                    <p className="product-price">$14.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Rich, vibrant colors</li>
                            <li>Moisturizing formula</li>
                            <li>Non-drying</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Shea Butter, Vitamin E, Beeswax, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Lipstick;
