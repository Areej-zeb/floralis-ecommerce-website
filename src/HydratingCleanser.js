// src/pages/HydratingCleanser.js
import React from 'react';
import './Products.css';
import { useCart } from './CartContext';

function HydratingCleanser() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 4,
        name: 'Hydrating Cleanser',
        imgSrc: 'https://i.pinimg.com/750x/4e/62/70/4e6270996b083dfe00bbd824ecefb250.jpg', // Replace with the actual image link
        price: 18.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/750x/4e/62/70/4e6270996b083dfe00bbd824ecefb250.jpg" alt="Hydrating Cleanser" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Hydrating Cleanser</h1>
                    <p className="product-price">$18.99</p>
                    <div className="rating">★★★★★ (645 Reviews)</div>
                    <p className="product-description">
                        A nourishing cleanser that gently cleanses while maintaining the skin’s moisture barrier.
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
                            <li>Hydrating and gentle</li>
                            <li>For dry and sensitive skin</li>
                            <li>Paraben-free</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Glycerin, Hyaluronic Acid, Ceramides, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HydratingCleanser;
