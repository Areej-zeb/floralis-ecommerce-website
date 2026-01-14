// src/pages/LipScrub.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function LipScrub() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 35,
        name: 'Lip Scrub',
        imgSrc: 'https://media.marketspread.com/storage/5aac7d26-51b0-43a1-beb8-0070bcc2668d.apng', // Replace with the actual image link
        price: 7.99,
    };
    
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://media.marketspread.com/storage/5aac7d26-51b0-43a1-beb8-0070bcc2668d.apng" alt="Lip Scrub" className="main-image" />
      
                </div>
                <div className="product-details">
                    <h1>Lip Scrub</h1>
                    <div className="rating">★★★★☆ (70 Reviews)</div>
                    <p className="product-description">
                        Exfoliate and soften your lips with this gentle scrub.
                    </p>
                    <p className="product-price">$7.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Removes dead skin</li>
                            <li>Leaves lips smooth</li>
                            <li>Preps lips for makeup</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Sugar Crystals, Coconut Oil, Shea Butter, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LipScrub;
