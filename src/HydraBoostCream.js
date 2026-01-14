// src/pages/HydraBoostCream.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function HydraBoostCream() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 6,
        name: 'Hydra Boost Cream',
        imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/Moisturizer.jpg?v=1713219415', // Replace with the actual image link
        price: 29.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://venusaesthetics.pk/cdn/shop/files/Moisturizer.jpg?v=1713219415" alt="Hydra Boost Cream" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Hydra Boost Cream</h1>
                    <div className="price">$29.99</div>
                    <p className="product-description">
                        A hydrating cream that locks in moisture and keeps your skin looking fresh and plump.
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
                            <li>Deep hydration</li>
                            <li>Lightweight formula</li>
                            <li>Suitable for all skin types</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Glycerin, Hyaluronic Acid, Aloe Vera, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HydraBoostCream;
