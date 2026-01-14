// src/pages/GentleFoamCleanser.js
import { useCart } from './CartContext';
import React, { useState, useEffect } from 'react';
import './Products.css';

const images = [
    'https://i.pinimg.com/736x/31/c2/52/31c2528fd84debe2fee61804716de5cb.jpg', // Replace these with actual image URLs
    'https://image.made-in-china.com/2f0j00hopkRjgFgTbH/Beauty-Cosmetics-Skin-Care-Pink-Rose-Creamy-Jelly-Cleanser-Face-Wash.webp',
    'https://m.media-amazon.com/images/I/61F22XRytHL._AC_UF350,350_QL80_.jpg',
    'https://s.alicdn.com/@sc04/kf/H94758dbf2fbb43d9a9ae46ae2f548bd0C.jpg_720x720q50.jpg',
];

function GentleFoamCleanser() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 2,
        name: 'Gentle Foam Cleanser',
        imgSrc: 'https://i.pinimg.com/736x/31/c2/52/31c2528fd84debe2fee61804716de5cb.jpg', // Replace with the actual image link
        price: 20.99,
    };

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src={images[currentImageIndex]} alt="Gentle Foam Cleanser" className="main-image" />
                    <div className="thumbnail-images">
                        {images.map((imgSrc, index) => (
                            <img
                                key={index}
                                src={imgSrc}
                                alt={`Gentle Foam Cleanser ${index + 1}`}
                                className={currentImageIndex === index ? 'active-thumbnail' : ''}
                                onClick={() => setCurrentImageIndex(index)}
                            />
                        ))}
                    </div>
                </div>
                <div className="product-details">
                    <h1>Gentle Foam Cleanser</h1>
                    <p className="product-price">$20.99</p>
                    <div className="rating">
                        ★★★★★ (512 Reviews)
                    </div>
                    <p className="product-description">
                        A soft foam cleanser that gently removes impurities without drying out your skin.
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
                            <li>Gentle formula</li>
                            <li>Foaming action</li>
                            <li>Suitable for all skin types</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Sodium Coco-Sulfate, Glycerin, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GentleFoamCleanser;
