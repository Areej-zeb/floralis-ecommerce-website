// src/MemberPortal.js

import React, { useState } from 'react';

function MemberPortal() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="member-portal">
            <h2>{isLogin ? "Log In" : "Sign Up"}</h2>
            <form>
                <label>Email:</label>
                <input type="email" placeholder="Enter your email" required />
                
                <label>Password:</label>
                <input type="password" placeholder="Enter your password" required />

                {!isLogin && (
                    <>
                        <label>Confirm Password:</label>
                        <input type="password" placeholder="Confirm your password" required />
                    </>
                )}

                <button type="submit">{isLogin ? "Log In" : "Sign Up"}</button>
            </form>

            <p onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
            </p>
        </div>
    );
}

export default MemberPortal;
