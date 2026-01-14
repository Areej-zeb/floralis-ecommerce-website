import React from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Cart.css';

function Cart() {
    const { cartItems, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate(); // Initialize navigate

    // Calculate total price
    const totalPrice = cartItems.reduce((total, item) => {
        const itemPrice = Number(item.price) || 0; // Ensure price is a valid number
        return total + itemPrice * item.quantity;
    }, 0);

    // Define handleCheckout function
    const handleCheckout = () => {
        if (cartItems.length > 0) {
            navigate('/checkout'); // Navigate to the Checkout page
        } else {
            alert('Your cart is empty. Add items to proceed.');
        }
    };

    return (
        <div className="cart-page">
            <h1>Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    {cartItems.map((item) => {
                        const itemPrice = Number(item.price) || 0; // Ensure item price is valid
                        const itemTotal = (itemPrice * item.quantity).toFixed(2); // Total for this item

                        return (
                            <div key={item.id} className="cart-item">
                                {/* Display product image */}
                                <img src={item.imgSrc} alt={item.name} className="cart-item-image" />
                                <div>
                                    <h3>{item.name}</h3>
                                    <p>Price: ${itemPrice.toFixed(2)}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>Total: ${itemTotal}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </div>
                        );
                    })}
                    <h2>Total Price: ${totalPrice.toFixed(2)}</h2>
                    <button className="checkout-button" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </div>
            )}
        </div>
    );
}

export default Cart;
