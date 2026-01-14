// src/pages/RefreshingBodyWash.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function RefreshingBodyWash() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 19,
        name: 'Refreshing Body Wash',
        imgSrc: 'https://i.pinimg.com/736x/3b/b1/ac/3bb1aca61679a5e94d1f27b4ee69fc37.jpg', // Replace with the actual image link
        price: 12.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/736x/3b/b1/ac/3bb1aca61679a5e94d1f27b4ee69fc37.jpg" alt="Refreshing Body Wash" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Refreshing Body Wash</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$12.99</div>
                    <p className="product-description">
                        A refreshing body wash that cleanses and energizes your skin for a vibrant start to your day.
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
                            <li>Refreshing scent</li>
                            <li>Gentle cleansing</li>
                            <li>Hydrating formula</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Aloe Vera, Tea Tree Oil, Vitamin E, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RefreshingBodyWash;
