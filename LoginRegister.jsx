import React, { useState } from "react";

function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("Login button clicked (React state working)");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage("Register button clicked (React state working)");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{isLogin ? "Login" : "Register"}</h2>

        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" style={styles.input} />
          )}

          <input type="email" placeholder="Email" style={styles.input} />
          <input type="password" placeholder="Password" style={styles.input} />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              style={styles.input}
            />
          )}

          <button style={styles.button}>
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p style={styles.switch}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            style={styles.link}
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? " Register" : " Login"}
          </span>
        </p>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f7ff",
  },
  card: {
    width: "350px",
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4a63e7",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  switch: {
    marginTop: "15px",
  },
  link: {
    color: "#4a63e7",
    cursor: "pointer",
    fontWeight: "bold",
  },
  message: {
    marginTop: "10px",
    color: "green",
  },
};

export default LoginRegister;
