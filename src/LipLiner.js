// src/pages/LipLiner.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function LipLiner() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 34,
        name: 'Lip Liner',
        imgSrc: 'https://simplysaima.wordpress.com/wp-content/uploads/2022/09/simply-saima-charlotte-tilbury-lip-cheat-lip-liners-2.jpg?w=900', // Replace with the actual image link
        price: 8.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://simplysaima.wordpress.com/wp-content/uploads/2022/09/simply-saima-charlotte-tilbury-lip-cheat-lip-liners-2.jpg?w=900" alt="Lip Liner" className="main-image" />
    
                </div>
                <div className="product-details">
                    <h1>Lip Liner</h1>
                    <div className="rating">★★★★☆ (85 Reviews)</div>
                    <p className="product-description">
                        Define and enhance your lips with precision.
                    </p>
                    <p className="product-price">$8.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Smudge-proof</li>
                            <li>Easy glide application</li>
                            <li>Long-lasting</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Wax Blend, Pigments, Vitamin E, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LipLiner;
