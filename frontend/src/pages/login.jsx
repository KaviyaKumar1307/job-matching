import React, { useState } from "react";
import "./login.css";

function Login({ onLogin, onSignup }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Login failed");
                return;
            }

            console.log("Logged in user:", data.user);

            onLogin(data.user);

        } catch (error) {

            console.error(error);

            setError(
                "Cannot connect to backend"
            );

        } finally {

            setLoading(false);

        }
    };


    return (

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

                <button
                    className="close-btn"
                    type="button"
                >
                    ×
                </button>


                <h2>LOGIN</h2>


                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />


                    <a href="#" className="forgot">
                        Forgot password?
                    </a>


                    {error && (
                        <p style={{
                            color: "red",
                            marginBottom: "10px"
                        }}>
                            {error}
                        </p>
                    )}


                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Log In"
                        }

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
    );
}

export default Login;