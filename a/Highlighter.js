// src/pages/Highlighter.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function Highlighter() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 25,
        name: 'Highlighter',
        imgSrc: 'link_to_image3', // Replace with the actual image link
        price: 14.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/df/43/9e/df439efbe9884d541e49fb0134fd0a83.jpg" alt="Highlighter" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Highlighter</h1>
                    <div className="rating">★★★★★ (219 Reviews)</div>
                    <p className="product-description">
                        Add a luminous glow to your skin with this smooth, radiant highlighter.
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
                            <li>Buildable glow</li>
                            <li>Soft, blendable formula</li>
                            <li>Long-lasting shimmer</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Mica, Silica, Iron Oxides, etc.</p>
                    </div>
                    <button className="review-button">Leave a Review</button>
                </div>
            </div>
        </div>
    );
}

export default Highlighter;
