// src/pages/Lips.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

const lipsProducts = [
    { id: '31', name: 'Lipstick', imgSrc: 'https://www.heygirl.pk/cdn/shop/products/charlotte_tilbury_lipstick_pillow_talk_medium_71af06c0-4ecb-48cd-9f50-5df8188d28f1.jpg?v=1652778829&width=1920', price: 14.99 },
    { id: '32', name: 'Lip Gloss', imgSrc: 'https://www.meritbeauty.com/cdn/shop/products/Merit_Shade_Slick_Falcon_Product_b5db097d-604d-4aef-9d19-6c78f86c69aa_2000x.jpg?v=1684427978', price: 12.99 },
    { id: '33', name: 'Lip Balm', imgSrc: 'https://diorboutique-il.com/cdn/shop/products/Y0996214_C021400100_E01_ZHC_0adae1db-d764-44e8-930e-528df2dfd87c_2048x.jpg?v=1691060781', price: 9.99 },
    { id: '34', name: 'Lip Liner', imgSrc: 'https://simplysaima.wordpress.com/wp-content/uploads/2022/09/simply-saima-charlotte-tilbury-lip-cheat-lip-liners-2.jpg?w=900', price: 8.99 },
    { id: '35', name: 'Lip Scrub', imgSrc: 'https://media.marketspread.com/storage/5aac7d26-51b0-43a1-beb8-0070bcc2668d.apng', price: 7.99 },
]

function Lips() {
    const {addToCart} = useCart();

    return (
        <div className="cleanser-page">
            <h1>Lip Products</h1>
            <div className="product-grid">
                {lipsProducts.map((product) => (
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

export default Lips;
