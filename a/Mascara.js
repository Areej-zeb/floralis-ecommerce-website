// src/pages/Mascara.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function Mascara() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 26,
        name: 'Mascara',
        imgSrc: 'https://vader-prod.s3.amazonaws.com/1618935189-lashslick-portrait__1_.jpg', // Replace with the actual image link
        price: 15.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://vader-prod.s3.amazonaws.com/1618935189-lashslick-portrait__1_.jpg" alt="Mascara" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Mascara</h1>
                    <div className="rating">★★★★★ (300 Reviews)</div>
                    <p className="product-description">
                        Define your lashes with this volumizing and lengthening mascara.
                    </p>
                    <p className="product-price">$15.99</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Clump-free formula</li>
                            <li>Water-resistant</li>
                            <li>Long-lasting wear</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Aqua, Beeswax, Iron Oxides, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Mascara;
