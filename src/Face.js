// src/pages/Face.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

    const faceProducts = [
        { id: 21, name: 'Foundation', imgSrc: 'https://i.pinimg.com/736x/5a/28/98/5a2898551525caa812c094a3b7aae10b.jpg', price: 19.99 },
        { id: 22, name: 'Blush', imgSrc: 'https://i.pinimg.com/736x/ca/e1/3e/cae13ece959d7a6325ed9a1c12b33c9b.jpg', price: 14.99 },
        { id: 23, name: 'Primer', imgSrc: 'https://m.media-amazon.com/images/I/61hDwuIpNzL.jpg', price: 17.99 },
        { id: 24, name: 'Concealer', imgSrc: 'https://images.asos-media.com/products/milk-makeup-future-fluid-all-over-cream-concealer/205266339-4?$n_640w$&wid=513&fit=constrain', price: 16.99 },
        { id: 25, name: 'Highlighter', imgSrc: 'https://i.pinimg.com/736x/df/43/9e/df439efbe9884d541e49fb0134fd0a83.jpg', price: 14.99 },
    ];

function Face() {
    const { addToCart } = useCart(); 

    return (
        <div className="cleanser-page">
            <h1>Face Products</h1>
            <div className="product-grid">
                {faceProducts.map((product) => (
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

export default Face;
