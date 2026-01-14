// src/pages/SignUp.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from './services/api';
import './Auth.css';

function SignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        fullName: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            const data = await authAPI.signup(formData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/exclusive-offers');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <h1>Join Us!</h1>
            <p>Sign up to access exclusive offers and leave reviews.</p>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            <form className="auth-form" onSubmit={handleSubmit}>
                <label>
                    Full Name
                    <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name" 
                        required 
                    />
                </label>
                <label>
                    Username
                    <input 
                        type="text" 
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username" 
                        required 
                    />
                </label>
                <label>
                    Email
                    <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email" 
                        required 
                    />
                </label>
                <label>
                    Password
                    <input 
                        type="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a password" 
                        required 
                    />
                </label>
                <button type="submit" disabled={loading}>
                    {loading ? 'Signing up...' : 'Sign Up'}
                </button>
            </form>
            <p>
                Already a member? <a href="/login">Login here</a>
            </p>
        </div>
    );
}

export default SignUp;
