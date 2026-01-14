import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

function Login() {
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("User logged in");
        navigate("/exclusive-offers"); // Redirect to Exclusive Offers page
    };

    return (
        <div className="auth-page">
            <h1>Welcome Back!</h1>
            <p>Login to access exclusive offers and leave reviews.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label>
                    Username
                    <input type="text" placeholder="Enter your username" required />
                </label>
                <label>
                    Password
                    <input type="password" placeholder="Enter your password" required />
                </label>
                <button type="submit">Login</button>
            </form>
            <p>
                Not a member? <a href="/sign-up">Sign up here</a>
            </p>
        </div>
    );
}

export default Login;
