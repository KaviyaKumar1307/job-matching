import React from "react";

function Signup({ onLogin }) {
  return (
    <div style={styles.page}>
      <div style={styles.box}>

        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          style={styles.input}
        />

        <button style={styles.button}>
          Sign Up
        </button>

        <p style={styles.text}>
          Already have an account?{" "}
          <button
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
    background: "#f2f5f7",
  },

  box: {
    width: "400px",
    padding: "40px",
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    borderRadius: "8px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "14px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "4px",
    background: "#12b8d0",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
  },

  text: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
  },

  link: {
    border: "none",
    background: "none",
    color: "#12b8d0",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Signup;