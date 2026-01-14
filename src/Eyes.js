// src/pages/Eyes.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

const eyesProducts = [
    { id: 26, name: 'Mascara', imgSrc: 'https://vader-prod.s3.amazonaws.com/1618935189-lashslick-portrait__1_.jpg', price: 15.99 },
    { id: 27, name: 'Eyeliner', imgSrc: 'https://i.pinimg.com/736x/3d/3e/e7/3d3ee77e55e057bd9d2d5da39c55e1df.jpg', price: 12.99 },
    { id: 28, name: 'Eyeshadow Palette', imgSrc: 'https://i.pinimg.com/736x/24/7f/82/247f82e7bd88d4d1fa0cc0fa0916f9fe.jpg', price: 29.99 },
    { id: 29, name: 'Brow Pencil', imgSrc: 'https://images.squarespace-cdn.com/content/v1/5b5d20e97e3c3a82462b7cba/825352d0-6337-479e-a774-fe3acb1d8a3d/_RLJ9363-Edit+copy.jpg?format=1500w', price: 10.99 },
    { id: 30, name: 'Lash Curler', imgSrc: 'https://i.pinimg.com/736x/e2/0c/bc/e20cbce49ad7bac983ee0d73b9c8205c.jpg', price: 8.99 },
];

function Eyes() {
    const {addToCart} = useCart();

    return (
        <div className="cleanser-page">
            <h1>Eye Products</h1>
            <div className="product-grid">
                {eyesProducts.map((product) => (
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

export default Eyes;
