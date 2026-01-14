// src/pages/ExfoliatingBodyScrub.js

import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function ExfoliatingBodyScrub() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 17,
        name: 'Exfoliating Body Scrub',
        imgSrc: 'https://nclabeauty.com/cdn/shop/products/NCLA_1500px_heysugar_papaya_1_grande.jpg?v=1656472595', // Replace with the actual image link
        price: 14.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://nclabeauty.com/cdn/shop/products/NCLA_1500px_heysugar_papaya_1_grande.jpg?v=1656472595" alt="Exfoliating Body Scrub" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Exfoliating Body Scrub</h1>
                    <div className="rating">★★★★☆</div>
                    <div className="product-price">$14.99</div>
                    <p className="product-description">
                        A rejuvenating body scrub that exfoliates dead skin cells, revealing smooth, radiant skin.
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
                            <li>Removes dead skin cells</li>
                            <li>Promotes glowing skin</li>
                            <li>Gentle exfoliation</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Sea Salt, Coconut Oil, Jojoba Beads, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ExfoliatingBodyScrub;
