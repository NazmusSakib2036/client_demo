// src/components/AuthPage/AuthPage.jsx

import React, { useState } from 'react';
import './CSS/signin.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="auth_page">
      <div className="auth_container">
        <h1>{isLogin ? "Sign In" : "Sign Up"}</h1>
        <div className="auth_fields">
          {!isLogin && (
            <input type="text" placeholder="Your Name" />
          )}
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <div className="auth_agree">
              <input type="checkbox" name="" id="terms_agree" />
              <label htmlFor="terms_agree">I agree to the Terms and Privacy Policy</label>
            </div>
          <button>{isLogin ? "Continue" : "Continue"}</button>
        </div>

        {isLogin ? (
          <p className="auth_toggle">
            Don't have an account? 
            <span onClick={toggleForm}>Sign Up here</span>
          </p>
        ) : (
          <>
            <p className="auth_toggle">
              Already have an account? 
              <span onClick={toggleForm}>Login here</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPage;