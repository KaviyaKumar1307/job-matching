import React, { useState } from "react";

function Signup({ onLogin }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSignup = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        if (!name || !email || !password || !confirmPassword) {
            setError("Please fill all fields");
            return;
        }


        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }


        setLoading(true);


        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {
                setError(data.message || "Signup failed");
                return;
            }


            console.log("Signup successful:", data.user);

            setSuccess("Account created successfully!");

            setTimeout(() => {
                onLogin();
            }, 1000);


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

        <div style={styles.page}>

            <div style={styles.box}>

                <h2>Create Account</h2>


                <form onSubmit={handleSignup}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        style={styles.input}
                    />


                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        style={styles.input}
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        style={styles.input}
                    />


                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        style={styles.input}
                    />


                    {error && (
                        <p style={styles.error}>
                            {error}
                        </p>
                    )}


                    {success && (
                        <p style={styles.success}>
                            {success}
                        </p>
                    )}


                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading
                            ? "Creating..."
                            : "Sign Up"
                        }
                    </button>

                </form>


                <p style={styles.text}>

                    Already have an account?{" "}

                    <button
                        type="button"
                        onClick={onLogin}
                        style={styles.link}
                    >
                        Login
                    </button>

                </p>

            </div>

        </div>

    );
}


const styles = {

    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f2f5f7"
    },

    box: {
        width: "400px",
        padding: "40px",
        background: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        borderRadius: "8px"
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        fontSize: "14px",
        boxSizing: "border-box"
    },

    button: {
        width: "100%",
        padding: "12px",
        border: "none",
        borderRadius: "4px",
        background: "#12b8d0",
        color: "white",
        fontSize: "15px",
        cursor: "pointer"
    },

    text: {
        textAlign: "center",
        marginTop: "20px",
        fontSize: "14px"
    },

    link: {
        border: "none",
        background: "none",
        color: "#12b8d0",
        cursor: "pointer",
        fontSize: "14px"
    },

    error: {
        color: "red",
        fontSize: "14px",
        marginBottom: "10px"
    },

    success: {
        color: "green",
        fontSize: "14px",
        marginBottom: "10px"
    }

};

export default Signup;