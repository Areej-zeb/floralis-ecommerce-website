// src/pages/FragranceShopAll.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

const fragrances = [
        { id: 36, name: 'Ocean Breeze', imgSrc: 'https://assets.vogue.com/photos/58915806b482c0ea0e4d7a2a/master/pass/pastel-perfume-spring-1.jpg', price: 45.99 },
        { id: 37, name: 'Lavender Dreams', imgSrc: 'https://img.stablecog.com/insecure/1920w/aHR0cHM6Ly9iLnN0YWJsZWNvZy5jb20vZjg1Y2I0YTMtMTMwMi00MjM4LTlmNGUtMjJmMTYzMTJlMzEyLmpwZWc.webp', price: 39.99 },
        { id: 38, name: 'Amber Sunset', imgSrc: 'https://img.stablecog.com/insecure/1920w/aHR0cHM6Ly9iLnN0YWJsZWNvZy5jb20vN2UyNWI2MGEtMTcwMC00MjcyLTkwMzAtMDI1ZTBlMmIzOWE2LmpwZWc.webp', price: 49.99 },
        { id: 39, name: 'Citrus Zest', imgSrc: 'https://mrwallpaper.com/images/high/aesthetic-instagram-chanel-perfume-hrhkgp0ovfvywi2w.jpg', price: 34.99 },
        { id: 40, name: 'Floral Essence', imgSrc: 'https://i.pinimg.com/originals/ce/fd/d3/cefdd3f5dbf79dd7c60334ffaf5a47de.jpg', price: 44.99 },
    ];

function FragranceShopAll() {
    const { addToCart } = useCart(); 

    return (
        <div className="cleanser-page">
            <h1>Shop All Fragrances</h1>
            <div className="product-grid">
                {fragrances.map((product) => (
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

export default FragranceShopAll;
