// src/pages/VitaminCSerum.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function VitaminCSerum() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 11,
        name: 'Vitamin C Serum',
        imgSrc: 'https://as2.ftcdn.net/v2/jpg/04/39/12/41/1000_F_439124111_d51Qaf9rhm5JEZ6VUSp80gxgzyi6xxbQ.jpg', // Replace with the actual image link
        price: 29.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://as2.ftcdn.net/v2/jpg/04/39/12/41/1000_F_439124111_d51Qaf9rhm5JEZ6VUSp80gxgzyi6xxbQ.jpg" alt="Vitamin C Serum" className="main-image" />
                </div>
                <div className="product-details">
                    <h1>Vitamin C Serum</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$29.99</div>
                    <p className="product-description">
                        A powerful antioxidant serum that brightens skin tone and reduces signs of aging.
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
                            <li>Reduces hyperpigmentation</li>
                            <li>Brightens skin</li>
                            <li>Boosts collagen production</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Vitamin C, Hyaluronic Acid, Ferulic Acid, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default VitaminCSerum;
