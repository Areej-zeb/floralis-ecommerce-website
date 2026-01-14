// src/pages/SignUp.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

function SignUp() {
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("User signed up");
        navigate('/exclusive-offers'); // Redirect to Exclusive Offers page
    };

    return (
        <div className="auth-page">
            <h1>Join Us!</h1>
            <p>Sign up to access exclusive offers and leave reviews.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label>
                    Username
                    <input type="text" placeholder="Enter your username" required />
                </label>
                <label>
                    Email
                    <input type="email" placeholder="Enter your email" required />
                </label>
                <label>
                    Password
                    <input type="password" placeholder="Create a password" required />
                </label>
                <button type="submit">Sign Up</button>
            </form>
            <p>
                Already a member? <a href="/login">Login here</a>
            </p>
        </div>
    );
}

export default SignUp;
