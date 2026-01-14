// src/pages/UltraRepairCream.js
import { useCart } from './CartContext';
import React from 'react';
import './Products.css';

function UltraRepairCream() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 8,
        name: 'Ultra Repair Cream',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmI-ynYa4_N95hTo6cXGWaR02YyWfiUoRKsXHv04E-f5veDzd3Bzx8LpHsYItNHi7axQo&usqp=CAU', // Replace with the actual image link
        price: 34.99,
    };
    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmI-ynYa4_N95hTo6cXGWaR02YyWfiUoRKsXHv04E-f5veDzd3Bzx8LpHsYItNHi7axQo&usqp=CAU" alt="Ultra Repair Cream" className="main-image" />
 
                </div>
                <div className="product-details">
                    <h1>Ultra Repair Cream</h1>
                    <div className="rating">★★★★★</div>
                    <div className="product-price">$34.99</div>
                    <p className="product-description">
                        A rich, nourishing cream that repairs and protects your skin, ideal for dry and sensitive skin types.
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
                            <li>Deep nourishment</li>
                            <li>Soothes irritation</li>
                            <li>Ideal for sensitive skin</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Shea Butter, Colloidal Oatmeal, Ceramides, Licorice Root Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UltraRepairCream;
