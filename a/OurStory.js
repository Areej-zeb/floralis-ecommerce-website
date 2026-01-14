// src/pages/OurStory.js

import React from 'react';
import './AboutPage.css';

function OurStory() {
    return (
        <div className="about-page">
            <div className="about-content">
                <h1>Our Story</h1>
                <p className="subtitle">
                    Discover the essence of natural beauty with Floralis.
                </p>
                <p>
                    Floralis was founded with a vision to bridge the gap between beauty and nature. We are inspired by
                    the essence of florals and the power of natural ingredients, creating products that are as gentle as they are effective.
                </p>
                <p>
                    Every product in our collection is crafted with care, focusing on sustainability, transparency, and 
                    a commitment to cruelty-free beauty. We believe in beauty that enhances your natural radiance without 
                    compromising on quality or ethics.
                </p>
            </div>
            <div className="about-image">
                <img src="https://verenamichelitsch.com/wp-content/uploads/2023/07/tower_group.jpg" alt="Our Story" />
            </div>
        </div>
    );
}

export default OurStory;
