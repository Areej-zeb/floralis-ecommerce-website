// src/pages/Moisturizers.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext'; 
const moisturizers = [
    { id: 6, name: 'Hydra Boost Cream', imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/Moisturizer.jpg?v=1713219415', price: 29.99 },
    { id: 7, name: 'Daily Glow Moisturizer', imgSrc: 'https://img.freepik.com/premium-photo/antiage-beauty-face-moisturizer-cream-sensitive-skin-luxury-spa-cosmetic-clean-skincare-brand-product-as-holiday-gift_360074-32515.jpg', price: 24.99 },
    { id: 8, name: 'Ultra Repair Cream', imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmI-ynYa4_N95hTo6cXGWaR02YyWfiUoRKsXHv04E-f5veDzd3Bzx8LpHsYItNHi7axQo&usqp=CAU', price: 34.99 },
    { id: 9, name: 'Radiant Skin Lotion', imgSrc: 'https://p16-va.lemon8cdn.com/tos-maliva-v-ac5634-us/7a88052feccc431999be6d0cf0a8340d~tplv-tej9nj120t-origin.webp', price: 27.99 },
    { id: 10, name: 'Lightweight Gel Moisturizer', imgSrc: 'https://functionofbeauty.com/cdn/shop/files/FOB-PDP-BodyLotion_02_3000x.progressive.jpg?v=1706714412', price: 22.99 },
];

function Moisturizers() {
    const { addToCart } = useCart(); 

    return (
        <div className="cleanser-page">
            <h1>Moisturizers</h1>
            <div className="product-grid">
                {moisturizers.map((product) => (
                    <div key={product.id} className="product-card">
                        <Link to={`/product/${product.id}`} className="product-link">
                            <img src={product.imgSrc} alt={product.name} className="product-image" />
                            <p className="product-name">{product.name}</p>
                            <p className="product-price">${product.price}</p>
                        </Link>
                        <button
                            onClick={() => addToCart({ ...product, quantity: 1 })}
                            className="add-to-cart-button"
                        >
                            Quick Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Moisturizers;
