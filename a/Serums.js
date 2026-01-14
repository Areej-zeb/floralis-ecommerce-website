// src/pages/Serums.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

const serums = [
    { id: 11, name: 'Vitamin C Serum', imgSrc: 'https://as2.ftcdn.net/v2/jpg/04/39/12/41/1000_F_439124111_d51Qaf9rhm5JEZ6VUSp80gxgzyi6xxbQ.jpg', price: 29.99 },
    { id: 12, name: 'Hyaluronic Acid Serum', imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/HyaluronicSerum.jpg?v=1713219011', price: 24.99 },
    { id: 13, name: 'Retinol Renewal Serum', imgSrc: 'https://venusaesthetics.pk/cdn/shop/files/RetinolSerum.jpg?v=1719168028', price: 34.99 },
    { id: 14, name: 'Anti-Aging Serum', imgSrc: 'https://i.pinimg.com/736x/9c/a7/98/9ca7984e783b0d53396f795b78d4459c.jpg', price: 39.99 },
    { id: 15, name: 'Brightening Serum', imgSrc: 'https://i.pinimg.com/originals/40/ae/0f/40ae0f08451a0e6c78f1e30487902d36.jpg', price: 32.99 },
];

function Serums() {
    const { addToCart } = useCart(); 

    return (
        <div className="cleanser-page">
            <h1>Serums</h1>
            <div className="product-grid">
                {serums.map((product) => (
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

export default Serums;
