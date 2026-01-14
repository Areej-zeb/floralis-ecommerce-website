import React, { useState } from 'react';
import './App.css';

const products = [
    "Eco Face Cleanser", "Gentle Foam Cleanser", "Deep Clean Gel", "Hydrating Cleanser", "Purifying Cleanser",
    "Hydra Boost Cream", "Daily Glow Moisturizer", "Ultra Repair Cream", "Radiant Skin Lotion", "Lightweight Gel Moisturizer",
    "Vitamin C Serum", "Hyaluronic Acid Serum", "Retinol Renewal Serum", "Anti-Aging Serum", "Brightening Serum",
    "Nourishing Body Lotion", "Exfoliating Body Scrub", "Moisturizing Body Butter", "Refreshing Body Wash", "Soothing Body Oil",
    "Foundation", "Blush", "Primer", "Concealer", "Highlighter",
    "Mascara", "Eyeliner", "Eyeshadow Palette", "Brow Pencil", "Lash Curler",
    "Lipstick", "Lip Gloss", "Lip Balm", "Lip Liner", "Lip Scrub",
    "Ocean Breeze", "Lavender Dreams", "Amber Sunset", "Citrus Zest", "Floral Essence"
];

function ExclusiveOffers() {
    const [selectedProduct, setSelectedProduct] = useState("");
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Review Submitted:", { selectedProduct, rating, reviewText });
        alert("Thank you for your review!");
        // Reset the form
        setSelectedProduct("");
        setRating(0);
        setReviewText("");
    };

    return (
        <div className="exclusive-offers-page">
            <div className="exclusive-banner">
                <h1>Exclusive Offers Just for You!</h1>
                <p>Enjoy members-only deals and benefits.</p>
            </div>

            <div className="review-section">
                <h2>Leave a Review</h2>
                <form className="review-form" onSubmit={handleSubmit}>
                    <label>
                        Select Product
                        <select 
                            value={selectedProduct} 
                            onChange={(e) => setSelectedProduct(e.target.value)} 
                            required
                        >
                            <option value="" disabled>Select a product</option>
                            {products.map((product, index) => (
                                <option key={index} value={product}>{product}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Your Rating (1-5)
                        <input 
                            type="number" 
                            min="1" 
                            max="5" 
                            value={rating} 
                            onChange={(e) => setRating(Number(e.target.value))} 
                            required
                        />
                    </label>
                    <label>
                        Write a Review (Optional)
                        <textarea 
                            placeholder="Share your thoughts about the product..." 
                            value={reviewText} 
                            onChange={(e) => setReviewText(e.target.value)} 
                        />
                    </label>
                    <button type="submit">Submit Review</button>
                </form>
            </div>
        </div>
    );
}

export default ExclusiveOffers;
