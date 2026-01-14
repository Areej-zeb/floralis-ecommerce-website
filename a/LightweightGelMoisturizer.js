// src/pages/LightweightGelMoisturizer.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function LightweightGelMoisturizer() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 10,
        name: 'Lightweight Gel Moisturizer',
        imgSrc: 'https://functionofbeauty.com/cdn/shop/files/FOB-PDP-BodyLotion_02_3000x.progressive.jpg?v=1706714412', // Replace with the actual image link
        price: 22.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://functionofbeauty.com/cdn/shop/files/FOB-PDP-BodyLotion_02_3000x.progressive.jpg?v=1706714412" alt="Lightweight Gel Moisturizer" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Lightweight Gel Moisturizer</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$22.99</div>
                    <p className="product-description">
                        A refreshing gel moisturizer that hydrates your skin without clogging pores, perfect for oily and combination skin.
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
                            <li>Oil-free hydration</li>
                            <li>Calms redness</li>
                            <li>Lightweight texture</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Hyaluronic Acid, Cucumber Extract, Green Tea, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LightweightGelMoisturizer;
