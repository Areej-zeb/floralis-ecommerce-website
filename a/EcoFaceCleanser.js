// src/pages/EcoFaceCleanser.js
import { useCart } from './CartContext';
import React, { useState, useEffect } from 'react';
import './Products.css';

const images = [
    'https://i.pinimg.com/736x/0c/e6/af/0ce6afa6680767449dba8c9f60c1fb2c.jpg', // Replace these with actual image URLs
    'https://di2ponv0v5otw.cloudfront.net/posts/2021/11/30/61a6cca4bcdb2f8ff98b806f/m_61a6ccc7800f64439934b58e.jpg',
    'https://di2ponv0v5otw.cloudfront.net/posts/2020/08/06/5f2cc614d737fd9afbc22ab7/m_5f2cc632ff7c5a11cc858715.jpg',
    'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/101/MTA-165738034/no-brand_no-brand_full01.jpg',
];

function EcoFaceCleanser() {
    const { addToCart } = useCart(); // Access the `addToCart` function from the context

    // Product details
    const product = {
        id: 1,
        name: 'Eco Face Cleanser',
        imgSrc: 'https://i.pinimg.com/736x/0c/e6/af/0ce6afa6680767449dba8c9f60c1fb2c.jpg', // Replace with the actual image link
        price: 24.99,
    };

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000); // Change image every 3 seconds

        return () => clearInterval(interval); // Clean up interval on component unmount
    }, []);

    return (
        <div className="product-page">
            <div className="product-content">
                <div className="product-images">
                    <img src={images[currentImageIndex]} alt="Eco Face Cleanser" className="main-image" />
                    <div className="thumbnail-images">
                        {images.map((imgSrc, index) => (
                            <img
                                key={index}
                                src={imgSrc}
                                alt={`Eco Face Cleanser ${index + 1}`}
                                className={currentImageIndex === index ? 'active-thumbnail' : ''}
                                onClick={() => setCurrentImageIndex(index)} // Allow clicking on thumbnails to change main image
                            />
                        ))}
                    </div>
                </div>
                <div className="product-details">
                    <h1>Eco Face Cleanser</h1>
                    <p className="product-price">$24.99</p>
                    <div className="rating">
                        ★★★★★ (987 Reviews)
                    </div>
                    <p className="product-description">
                        A gentle, eco-friendly face cleanser that nourishes and hydrates, leaving your skin soft and smooth.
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
                            <li>Eco-friendly packaging</li>
                            <li>Hydrating formula</li>
                            <li>Vegan</li>
                            <li>Suitable for sensitive skin</li>
                        </ul>
                    </div>
                    <div className="ingredients">
                        <h3>Ingredients</h3>
                        <p>Water, Glycerin, Aloe Vera, Green Tea Extract, etc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EcoFaceCleanser;
