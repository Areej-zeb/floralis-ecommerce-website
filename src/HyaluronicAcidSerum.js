// src/pages/HyaluronicAcidSerum.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function HyaluronicAcidSerum() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 12,
        name: 'Hyaluronic Acid Serum',
        imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/HyaluronicSerum.jpg?v=1713219011', // Replace with the actual image link
        price: 24.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://venusaesthetics.pk/cdn/shop/files/HyaluronicSerum.jpg?v=1713219011" alt="Hyaluronic Acid Serum" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Hyaluronic Acid Serum</h1>
                    <div className="rating">★★★★☆</div>
                    <div className="product-price">$24.99</div>
                    <p className="product-description">
                        A hydrating serum that replenishes skin moisture and promotes a smooth, plump appearance.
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
                            <li>Non-greasy</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Hyaluronic Acid, Vitamin B5, Sodium PCA, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HyaluronicAcidSerum;
