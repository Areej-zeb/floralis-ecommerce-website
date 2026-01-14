// src/pages/RetinolRenewalSerum.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function RetinolRenewalSerum() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 13,
        name: 'Retinol Renewal Serum',
        imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/RetinolSerum.jpg?v=1719168028', // Replace with the actual image link
        price: 34.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://venusaesthetics.pk/cdn/shop/files/RetinolSerum.jpg?v=1719168028" alt="Retinol Renewal Serum" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Retinol Renewal Serum</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$34.99</div>
                    <p className="product-description">
                        A renewal serum with retinol that helps reduce fine lines, wrinkles, and uneven skin tone.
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
                            <li>Reduces wrinkles</li>
                            <li>Improves skin elasticity</li>
                            <li>Brightens complexion</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Retinol, Niacinamide, Jojoba Oil, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RetinolRenewalSerum;
