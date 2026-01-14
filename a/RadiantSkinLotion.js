// src/pages/RadiantSkinLotion.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function RadiantSkinLotion() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 9,
        name: 'ARadiant Skin Lotion',
        imgSrc: 'https://p16-va.lemon8cdn.com/tos-maliva-v-ac5634-us/7a88052feccc431999be6d0cf0a8340d~tplv-tej9nj120t-origin.webp', // Replace with the actual image link
        price: 27.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://p16-va.lemon8cdn.com/tos-maliva-v-ac5634-us/7a88052feccc431999be6d0cf0a8340d~tplv-tej9nj120t-origin.webp" alt="Radiant Skin Lotion" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Radiant Skin Lotion</h1>
                    <div className="rating">★★★★☆</div>
                    <div className="product-price">$27.99</div>
                    <p className="product-description">
                        A lightweight lotion that enhances your skin's natural radiance, leaving it glowing and soft.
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
                            <li>Brightens skin tone</li>
                            <li>Quick absorption</li>
                            <li>Non-greasy formula</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Vitamin E, Jojoba Oil, Niacinamide, Rose Water, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RadiantSkinLotion;
