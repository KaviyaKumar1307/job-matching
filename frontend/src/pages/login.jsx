import React from "react";
import "./login.css";

function Login({ onLogin, onSignup }) {
  return (
    <div className="login-page">

      <div className="login-box">

        <div className="login-left">
          <div className="overlay">
            <h1>Welcome Back</h1>
            <p>
              Please log in with your personal
              details to stay connected with us.
            </p>
          </div>
        </div>

        <div className="login-right">

          <button className="close-btn" type="button">
            ×
          </button>

          <h2>LOGIN</h2>

          <form>
            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <a href="#" className="forgot">
              Forgot password?
            </a>

            <button
              type="button"
              className="login-btn"
              onClick={onLogin}
            >
              Log In
            </button>
          </form>

          <p className="signup-text">
            Don't have an account?{" "}
            <button
              type="button"
              className="signup-link"
              onClick={onSignup}
            >
              Signup
            </button>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;