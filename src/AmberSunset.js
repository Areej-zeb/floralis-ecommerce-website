import React from 'react';
import './Products.css';
import { useCart } from './CartContext'; // Import the cart context

function AmberSunset() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 38,
        name: 'Amber Sunset',
        imgSrc: 'https://img.stablecog.com/insecure/1920w/aHR0cHM6Ly9iLnN0YWJsZWNvZy5jb20vN2UyNWI2MGEtMTcwMC00MjcyLTkwMzAtMDI1ZTBlMmIzOWE2LmpwZWc.webp', // Replace with the actual image link
        price: 49.99,
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src={product.imgSrc} alt={product.name} className="main-image" />

                </div>
                <div className="product-details">
                    <h1>{product.name}</h1>
                    <div className="rating">★★★★★ (221 Reviews)</div>
                    <p className="product-description">
                        Bask in the warmth of amber and golden hues with this mesmerizing fragrance.
                    </p>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)} // Add product to the cart
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Rich amber tones</li>
                            <li>Warm and cozy scent</li>
                            <li>Ideal for special occasions</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Amber Resin, Sandalwood, Patchouli, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AmberSunset;
