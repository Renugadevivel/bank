import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Landmark, Mail, Lock } from "lucide-react";

function Login() {
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("Demo login submitted. Backend authentication is not connected.");
  };

  return (
    <section className="auth-section">
      <form className="auth-box" onSubmit={handleLogin}>
        <Landmark className="auth-icon" size={45} />

        <h1>Welcome Back!</h1>
        <p>Login to your Trust Bank account</p>

        <label>Email Address</label>
        <div className="input-box">
          <Mail />
          <input type="email"
            placeholder="Enter your email" required />
        </div>

        <label>Password</label>
        <div className="input-box">
          <Lock />
          <input type="password"
            placeholder="Enter your password"
            minLength="8" required />
        </div>

        <div className="remember">
          <label>
            <input type="checkbox" />
            Remember Me
          </label>
        </div>

        <button type="submit" className="main-btn">
          Login Now
        </button>

        {message && <p className="success-message">{message}</p>}

        <p>
          Don't have an account?
          <Link to="/signup"> Create Account</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;