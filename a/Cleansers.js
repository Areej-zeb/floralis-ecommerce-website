import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from './CartContext';
import { useProductContext } from './ProductContext';

const initialCleansers = [
    { id: 1, name: 'Eco Face Cleanser', imgSrc: 'https://i.pinimg.com/736x/0c/e6/af/0ce6afa6680767449dba8c9f60c1fb2c.jpg', link: '/product/1', price: 24.99 },
    { id: 2, name: 'Gentle Foam Cleanser', imgSrc: 'https://i.pinimg.com/736x/31/c2/52/31c2528fd84debe2fee61804716de5cb.jpg', link: '/product/2', price: 20.99 },
    { id: 3, name: 'Deep Clean Gel', imgSrc: 'https://images.squarespace-cdn.com/content/v1/6209b49747283877b0885284/1673543475755-AW48HFQC1TCFCPSHEKHS/Wash+Your+Face+5.jpg?format=1500w', link: '/product/3', price: 21.99 },
    { id: 4, name: 'Hydrating Cleanser', imgSrc: 'https://i.pinimg.com/750x/4e/62/70/4e6270996b083dfe00bbd824ecefb250.jpg', link: '/product/4', price: 18.99 },
    { id: 5, name: 'Purifying Cleanser', imgSrc: 'https://www.aestheticlife.com.au/cdn/shop/products/IMG_6380_800x.jpg?v=1637320573', link: '/product/5', price: 18.99 },
];

function Cleansers() {
    const { addToCart } = useCart();
    const { products } = useProductContext(); // Fetch products from global context
    const cleansers = [...initialCleansers, ...(products.Cleansers || [])]; // Combine initial and new products

    return (
        <div className="cleanser-page">
            <h1>Face Cleansers</h1>
            <div className="product-grid">
                {cleansers.map((product) => (
                    <div key={product.id} className="product-card">
                        <Link to={`/product/${product.id}`} className="product-link">
                            <img src={product.imgSrc} alt={product.name} className="product-image" />
                            <p className="product-name">{product.name}</p>
                            <p className="product-price">${product.price}</p>
                        </Link>
                        <button
                            onClick={() => addToCart(product)}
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

export default Cleansers;
