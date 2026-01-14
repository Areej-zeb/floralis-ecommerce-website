// src/pages/SoothingBodyOil.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function SoothingBodyOil() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 20,
        name: 'Soothing Body Oil',
        imgSrc: 'https://i.pinimg.com/originals/c6/83/2f/c6832fcf26bc7a4ac689dd09dc5b5fbd.jpg', // Replace with the actual image link
        price: 22.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://i.pinimg.com/originals/c6/83/2f/c6832fcf26bc7a4ac689dd09dc5b5fbd.jpg" alt="Soothing Body Oil" className="main-image" />

                </div>
                <div className="product-details">
                    <h1>Soothing Body Oil</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$22.99</div>
                    <p className="product-description">
                        A luxurious body oil that deeply nourishes your skin, leaving it smooth and radiant.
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
                            <li>Non-greasy formula</li>
                            <li>Intensely nourishing</li>
                            <li>Enhances skin radiance</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Argan Oil, Jojoba Oil, Vitamin E, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SoothingBodyOil;
