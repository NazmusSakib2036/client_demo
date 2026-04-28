// src/components/Signup/Signup.jsx
import React from 'react';
import './CSS/signin.css';

const Signup = () => {
  return (
    <div className="login_signup">
      <div className="login_signup-container">
        <h1>Sign Up</h1>
        <div className="login_signup-fields">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <button>Continue</button>
        </div>

        <p className="login_signup-login">
          Already have an account? <span><Link to:{/>}>Login here</Link></span>
        </p>
        <div className="login_signup-agree">
          <input type="checkbox" name="" id="" />
          <p>I agree to the Terms and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;