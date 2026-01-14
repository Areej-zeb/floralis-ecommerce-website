import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from './services/api';
import './Auth.css';

function EmployeeSignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        employeeId: '',
        name: '',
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
            const data = await authAPI.employeeSignup(formData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/employee-portal');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <h1>Employee Portal</h1>
            <p>Register to manage products in our store.</p>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            <form className="auth-form" onSubmit={handleSubmit}>
                <label>
                    Employee ID
                    <input 
                        type="text" 
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleChange}
                        placeholder="Enter your Employee ID" 
                        required 
                    />
                </label>
                <label>
                    Name
                    <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name" 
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
                        placeholder="Create a secure password" 
                        required 
                    />
                </label>
                <button type="submit" disabled={loading}>
                    {loading ? 'Signing up...' : 'Sign Up'}
                </button>
            </form>
        </div>
    );
}

export default EmployeeSignUp;
