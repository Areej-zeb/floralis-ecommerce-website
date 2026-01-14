// src/pages/CitrusZest.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function CitrusZest() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 39,
        name: 'Citrus Zest',
        imgSrc: 'https://mrwallpaper.com/images/high/aesthetic-instagram-chanel-perfume-hrhkgp0ovfvywi2w.jpg', // Replace with the actual image link
        price: 34.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://mrwallpaper.com/images/high/aesthetic-instagram-chanel-perfume-hrhkgp0ovfvywi2w.jpg" alt="Citrus Zest" className="main-image" />
  
                </div>
                <div className="product-details">
                    <h1>Citrus Zest</h1>
                    <div className="rating">★★★★☆ (132 Reviews)</div>
                    <p className="product-description">
                        Brighten your day with the tangy and refreshing notes of Citrus Zest.
                    </p>
                    <p className="product-price">$34.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Zesty citrus notes</li>
                            <li>Invigorating and energizing</li>
                            <li>Perfect for summer days</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Orange Peel, Lemon Oil, Grapefruit Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CitrusZest;
