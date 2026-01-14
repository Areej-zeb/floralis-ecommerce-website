import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

function EmployeeSignUp() {
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Employee signed up");
        navigate('/employee-portal'); // Redirect to the employee portal
    };

    return (
        <div className="auth-page">
            <h1>Employee Portal</h1>
            <p>Register to manage products in our store.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
                <label>
                    Employee ID
                    <input type="text" placeholder="Enter your Employee ID" required />
                </label>
                <label>
                    Name
                    <input type="text" placeholder="Your full name" required />
                </label>
                <label>
                    Password
                    <input type="password" placeholder="Create a secure password" required />
                </label>
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}

export default EmployeeSignUp;
