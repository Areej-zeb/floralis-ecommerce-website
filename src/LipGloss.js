// src/pages/LipGloss.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function LipGloss() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 32,
        name: 'Lip Gloss',
        imgSrc: 'https://www.meritbeauty.com/cdn/shop/products/Merit_Shade_Slick_Falcon_Product_b5db097d-604d-4aef-9d19-6c78f86c69aa_2000x.jpg?v=1684427978', // Replace with the actual image link
        price: 12.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://www.meritbeauty.com/cdn/shop/products/Merit_Shade_Slick_Falcon_Product_b5db097d-604d-4aef-9d19-6c78f86c69aa_2000x.jpg?v=1684427978" alt="Lip Gloss" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Lip Gloss</h1>
                    <div className="rating">★★★★☆ (98 Reviews)</div>
                    <p className="product-description">
                        Shiny and non-sticky lip gloss for a polished look.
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
                            <li>Glossy finish</li>
                            <li>Enriched with hydrating oils</li>
                            <li>Lightweight feel</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Jojoba Oil, Vitamin E, Mineral Oils, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LipGloss;
