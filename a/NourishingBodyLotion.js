// src/pages/NourishingBodyLotion.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function NourishingBodyLotion() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 16,
        name: 'Nourishing Body Lotion',
        imgSrc: 'https://en.aromatica.co.kr/web/product/medium/202306/c0145787c68b0b54f200b1bfa6d5abd6.jpg', // Replace with the actual image link
        price: 19.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://en.aromatica.co.kr/web/product/medium/202306/c0145787c68b0b54f200b1bfa6d5abd6.jpg" alt="Nourishing Body Lotion" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Nourishing Body Lotion</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$19.99</div>
                    <p className="product-description">
                        A hydrating body lotion that nourishes and softens your skin, leaving it radiant and smooth.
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
                            <li>Long-lasting moisture</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Aloe Vera, Shea Butter, Coconut Oil, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NourishingBodyLotion;
