// src/pages/LipBalm.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function LipBalm() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 33,
        name: 'Lip Balm',
        imgSrc: 'https://diorboutique-il.com/cdn/shop/products/Y0996214_C021400100_E01_ZHC_0adae1db-d764-44e8-930e-528df2dfd87c_2048x.jpg?v=1691060781', // Replace with the actual image link
        price: 9.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://diorboutique-il.com/cdn/shop/products/Y0996214_C021400100_E01_ZHC_0adae1db-d764-44e8-930e-528df2dfd87c_2048x.jpg?v=1691060781" alt="Lip Balm" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Lip Balm</h1>
                    <div className="rating">★★★★★ (210 Reviews)</div>
                    <p className="product-description">
                        A nourishing lip balm to keep your lips soft and hydrated.
                    </p>
                    <p className="product-price">$9.99</p>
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
                            <li>SPF 15 protection</li>
                            <li>Infused with natural oils</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Coconut Oil, Beeswax, Aloe Vera, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LipBalm;
