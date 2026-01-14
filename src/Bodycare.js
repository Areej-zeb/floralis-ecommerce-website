// src/pages/Bodycare.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';

const bodycare = [
    { id: 16, name: 'Nourishing Body Lotion', imgSrc: 'https://en.aromatica.co.kr/web/product/medium/202306/c0145787c68b0b54f200b1bfa6d5abd6.jpg', price: 19.99 },
    { id: 17, name: 'Exfoliating Body Scrub', imgSrc: 'https://nclabeauty.com/cdn/shop/products/NCLA_1500px_heysugar_papaya_1_grande.jpg?v=1656472595',price: 14.99 },
    { id: 18, name: 'Moisturizing Body Butter', imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsIjvyaQYfHJXV9QYyKgV3nCxZ3R6RYS2Bew&s',price: 24.99  },
    { id: 19, name: 'Refreshing Body Wash', imgSrc: 'https://i.pinimg.com/736x/3b/b1/ac/3bb1aca61679a5e94d1f27b4ee69fc37.jpg', price: 12.99 },
    { id: 20, name: 'Soothing Body Oil', imgSrc: 'https://i.pinimg.com/originals/c6/83/2f/c6832fcf26bc7a4ac689dd09dc5b5fbd.jpg', price: 22.99 },
];

function Bodycare() {
    const { addToCart } = useCart(); 

    return (
        <div className="cleanser-page">
            <h1>Bodycare</h1>
            <div className="product-grid">
                {bodycare.map((product) => (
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

export default Bodycare;
