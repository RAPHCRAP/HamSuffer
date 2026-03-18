import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../redux/userSlice";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  // Component state for each form field
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleRegister() {
    // Simple validation: name, email, password are required
    if (!name || !email || !password) {
      setErrorMsg("Name, email, and password are required.");
      return;
    }

    // Dispatch the registerUser action with all fields
    dispatch(
      registerUser({
        name,
        email,
        password,
        phone,
        bio,
      })
    );

    setSuccessMsg("Account created successfully! Redirecting to login...");
    setErrorMsg("");

    // After 2 seconds, navigate to login page
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>📝 Create Account</h2>
        <p style={styles.subtitle}>Join HamSuffer today</p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}
        {successMsg && <p style={styles.success}>{successMsg}</p>}

        <div style={styles.field}>
          <label style={styles.label}>Full Name *</label>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email *</label>
          <input
            type="email"
            placeholder="your@campus.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password *</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Phone Number</label>
          <input
            type="text"
            placeholder="03XX-XXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Bio (optional)</label>
          <textarea
            placeholder="A short bio about yourself..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            style={{ ...styles.input, height: "80px", resize: "vertical" }}
          />
        </div>

        <button onClick={handleRegister} style={styles.btn}>
          Register
        </button>

        <p style={styles.bottomText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.linkText}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0f0f1a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "40px",
    width: "100%",
    maxWidth: "440px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
  },
  title: {
    color: "#e94560",
    textAlign: "center",
    marginBottom: "6px",
    fontSize: "24px",
  },
  subtitle: {
    color: "#888",
    textAlign: "center",
    marginBottom: "24px",
    fontSize: "13px",
  },
  error: {
    color: "#e74c3c",
    backgroundColor: "#2c1a1a",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "13px",
    marginBottom: "16px",
  },
  success: {
    color: "#2ecc71",
    backgroundColor: "#1a2c1a",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "13px",
    marginBottom: "16px",
  },
  field: {
    marginBottom: "16px",
  },
  label: {
    display: "block",
    color: "#c8d6e5",
    marginBottom: "6px",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    backgroundColor: "#0f3460",
    border: "1px solid #1a4a7a",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  btn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "8px",
    fontWeight: "bold",
  },
  bottomText: {
    color: "#888",
    textAlign: "center",
    marginTop: "16px",
    fontSize: "13px",
  },
  linkText: {
    color: "#e94560",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Register;
