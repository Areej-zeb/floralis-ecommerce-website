import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { ordersAPI } from './services/api';
import './App.css';

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, setCartItems } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        phone: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const totalPrice = calculateTotal();
            const taxPrice = totalPrice * 0.1; // 10% tax
            const shippingPrice = totalPrice > 50 ? 0 : 5.99; // Free shipping over $50
            
            const orderData = {
                orderItems: cartItems.map(item => ({
                    product: item.id || item._id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                shippingAddress: {
                    fullName: formData.name,
                    email: formData.email,
                    address: formData.address,
                    city: formData.city,
                    zipCode: formData.zip,
                    phone: formData.phone
                },
                paymentMethod: 'Cash on Delivery',
                totalPrice: totalPrice + taxPrice + shippingPrice,
                taxPrice,
                shippingPrice
            };

            const order = await ordersAPI.create(orderData);
            
            alert(`Your order #${order._id} has been placed successfully!`);
            
            // Clear cart
            if (setCartItems) {
                setCartItems([]);
            }
            
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const total = calculateTotal();
    const tax = total * 0.1;
    const shipping = total > 50 ? 0 : 5.99;
    const finalTotal = total + tax + shipping;

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <h3>Order Summary</h3>
                {cartItems.map(item => (
                    <div key={item.id || item._id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                        {item.name} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                    </div>
                ))}
                <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
                    <div>Subtotal: ${total.toFixed(2)}</div>
                    <div>Tax (10%): ${tax.toFixed(2)}</div>
                    <div>Shipping: ${shipping === 0 ? 'FREE' : shipping.toFixed(2)}</div>
                    <div style={{ fontSize: '1.2em', marginTop: '10px' }}>
                        Total: ${finalTotal.toFixed(2)}
                    </div>
                </div>
            </div>

            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            
            <form className="checkout-form" onSubmit={handleSubmit}>
                <label>
                    Full Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Phone:
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Address:
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    City:
                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    ZIP Code:
                    <input
                        type="text"
                        name="zip"
                        value={formData.zip}
                        onChange={handleChange}
                        required
                    />
                </label>
                <button type="submit" className="submit-order-button" disabled={loading || cartItems.length === 0}>
                    {loading ? 'Processing...' : 'Place Order'}
                </button>
            </form>
        </div>
    );
}

export default Checkout;
