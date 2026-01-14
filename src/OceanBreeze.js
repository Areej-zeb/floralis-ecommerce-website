import React from 'react';
import './Products.css';
import { useCart } from './CartContext'; // Import the Cart Context

function OceanBreeze() {
    const { addToCart } = useCart(); // Access addToCart from the context

    const product = {
        id: 36,
        name: 'Ocean Breeze',
        price: 39.99,
        imgSrc: 'https://assets.vogue.com/photos/58915806b482c0ea0e4d7a2a/master/pass/pastel-perfume-spring-1.jpg',
    };

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src={product.imgSrc} alt={product.name} className="main-image" />
   
                </div>
                <div className="product-details">
                    <h1>{product.name}</h1>
                    <div className="rating">★★★★★ (150 Reviews)</div>
                    <p className="product-description">
                        A refreshing fragrance that evokes the feeling of an ocean breeze.
                    </p>
                    <p className="product-price">${product.price}</p>
                    <button
                        className="add-to-cart-button"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>
                    <div className="highlights">
                        <h3>Highlights</h3>
                        <ul>
                            <li>Refreshing scent</li>
                            <li>Long-lasting</li>
                            <li>Perfect for everyday use</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Alcohol, Aqua, Perfume, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OceanBreeze;
