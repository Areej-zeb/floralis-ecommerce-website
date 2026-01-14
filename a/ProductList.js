// src/ProductList.js

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ProductCard({ name, description, price, imageUrl, productId }) {
    return (
        <div className="product-card">
            <img src={imageUrl} alt={name} />
            <h3>{name}</h3>
            <p>{description}</p>
            <p className="price">${price}</p>
            {/* Use Link to navigate to the respective product page */}
            <Link to={`/product/${productId}`}>
                <button>Buy Now</button>
            </Link>
        </div>
    );
}

function ProductList() {
    const products = [
        { name: "Eco Face Cleanser", description: "Gentle and natural", price: 24.99, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqFYiPchzv6IaEqADaXXvqoguWaGZL5tSLEA&s", productId: 1 },
        { name: "Hydrating Cleanser", description: "For glowing skin", price: 18.99, imageUrl: "https://i.pinimg.com/236x/0a/60/7b/0a607bcd1926c44b8b2c61d343b33ef6.jpg", productId: 4 },
        { name: "Natural Lip Balm", description: "Moisturizing and eco-friendly", price: 9.99, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlQstO37CyKfJXl5DZ7d5yUTOP_XB25xt76A&s", productId: 33 },
        { name: "Radiant Skin Lotion", description: "SPF and hydration", price: 27.99, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3IREBaXW1LySRNa458mvdO5vucaCKpa2SNA&s", productId: 9 },
        { name: "Eyeshadow Palette", description: "Sparkly and trendy", price: 29.99, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMG_cz1RFDRwRVKG7Bj26ygddo6nNMH9uQkw&s", productId: 28 },
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true, // Enables autoplay
        autoplaySpeed: 2000, // Sets the speed to 2 seconds (2000ms)
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    return (
        <div className="carousel-container">
            <Slider {...settings}>
                {products.map((product, index) => (
                    <ProductCard key={index} {...product} />
                ))}
            </Slider>
        </div>
    );
}

export default ProductList;
