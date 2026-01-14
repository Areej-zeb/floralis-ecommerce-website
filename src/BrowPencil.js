// src/pages/BrowPencil.js
import { useCart } from './CartContext'; 
import React from 'react';
import './Products.css';

function BrowPencil() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 29,
        name: 'Brow Pencil',
        imgSrc: 'https://images.squarespace-cdn.com/content/v1/5b5d20e97e3c3a82462b7cba/825352d0-6337-479e-a774-fe3acb1d8a3d/_RLJ9363-Edit+copy.jpg?format=1500w', // Replace with the actual image link
        price: 10.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://images.squarespace-cdn.com/content/v1/5b5d20e97e3c3a82462b7cba/825352d0-6337-479e-a774-fe3acb1d8a3d/_RLJ9363-Edit+copy.jpg?format=1500w" alt="Brow Pencil" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Brow Pencil</h1>
                    <div className="rating">★★★★★ (275 Reviews)</div>
                    <p className="product-description">
                        Define your brows with this precise, long-lasting pencil.
                    </p>
                    <p className="product-price">$10.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Dual-ended design</li>
                            <li>Natural finish</li>
                            <li>Smudge-resistant</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Wax, Mineral Pigments, Vitamin E, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BrowPencil;
