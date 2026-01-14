// src/pages/ContactUs.js

import React from 'react';
import './AboutPage.css';

function ContactUs() {
    return (
        <div className="about-page">
            <div className="about-content">
                <h1>Contact Us</h1>
                <p className="subtitle">We’re here to help!</p>
                <div className="contact-details">
                    <p><strong>Email:</strong> support@floralis.com</p>
                    <p><strong>Phone:</strong> +1 234 567 890</p>
                    <p><strong>Address:</strong> 123 Floralis Street, Skincare City, SC 12345</p>
                    <p><strong>Customer Service Hours:</strong> Monday - Friday, 9 AM - 5 PM EST</p>
                </div>
            </div>
            <div className="about-image">
                <img src="https://i.pinimg.com/736x/a0/b5/d6/a0b5d6af83095de8b1b3d18e8751ab9b.jpg" alt="Contact Us" />
            </div>
        </div>
    );
}

export default ContactUs;
