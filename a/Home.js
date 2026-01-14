// src/Home.js

import React from 'react';
import ProductList from './ProductList';

function Home() {
    return (
        <main id="home">
            <section className="hero">
                <h2>More Text and Information</h2>
                <p>Click to know more</p>
                <button className="hero-button">Click to know more</button>
            </section>

            <section id="best-sellers" className="best-sellers-section">
                <h3>Best Sellers</h3>
                <ProductList />
            </section>

            <section className="shop-section">
                <div className="shop-item skincare">
                    <h4>Skin First</h4>
                    <button className="shop-button">Shop Skincare</button>
                </div>
                <div className="shop-item makeup">
                    <h4>Makeup Second</h4>
                    <button className="shop-button">Shop Makeup</button>
                </div>
            </section>

            <section className="get-the-look-section">
                <h2>Get the Look</h2>
                <div className="look-container">
                    {/* Add look items here */}
                </div>
            </section>
        </main>
    );
}

export default Home;
