// src/CartContext.js
import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function useCart() {
    return useContext(CartContext);
}

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [notification, setNotification] = useState('');

    const addToCart = (product) => {
        const itemExists = cartItems.find((item) => item.id === product.id);
        if (itemExists) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }

        // Show notification
        setNotification(`${product.name} added to the cart!`);

        // Automatically hide the notification after 3 seconds
        setTimeout(() => setNotification(''), 3000);
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    return (
        <CartContext.Provider value={{ cartItems, setCartItems, addToCart, removeFromCart, notification }}>
            {children}
        </CartContext.Provider>
    );
}
