import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from './services/api';
import './Auth.css';

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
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
            const data = await authAPI.login(formData.username, formData.password);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate("/exclusive-offers");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <h1>Welcome Back!</h1>
            <p>Login to access exclusive offers and leave reviews.</p>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            <form className="auth-form" onSubmit={handleSubmit}>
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
                    Password
                    <input 
                        type="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password" 
                        required 
                    />
                </label>
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <p>
                Not a member? <a href="/sign-up">Sign up here</a>
            </p>
        </div>
    );
}

export default Login;
