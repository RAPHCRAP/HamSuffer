import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/userSlice";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  // Local component state for form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  // This flag tracks whether the user clicked Login, so we know to show an error
  const [loginAttempted, setLoginAttempted] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get the list of all users and the currently logged-in user from Redux
  const users = useSelector((state) => state.user.users);
  const loggedInUser = useSelector((state) => state.user.loggedInUser);

  // useEffect runs every time loggedInUser changes
  // If login succeeded → loggedInUser is now set → redirect to dashboard
  useEffect(() => {
    if (loggedInUser) {
      navigate("/");
    }
  }, [loggedInUser, navigate]);

  // useEffect to show error ONLY when login was attempted but user wasn't found
  useEffect(() => {
    if (loginAttempted && !loggedInUser) {
      setErrorMsg("Invalid email or password. Please try again.");
      setLoginAttempted(false); // reset so it doesn't re-trigger
    }
  }, [loginAttempted, loggedInUser]);

  function handleLogin() {
    // Basic validation — check fields are not empty
    if (!email || !password) {
      setErrorMsg("Please fill in both fields.");
      return;
    }

    setErrorMsg(""); // clear any old error

    // Before dispatching, manually check if user exists
    // This is the clean beginner-friendly way to detect login failure
    const userExists = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!userExists) {
      setErrorMsg("Invalid email or password. Please try again.");
      return;
    }

    // Dispatch the loginUser action — this sets loggedInUser in Redux
    dispatch(loginUser({ email, password }));
    // The useEffect above will detect the change and redirect to "/"
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🚗 Login to HamSuffer</h2>
        <p style={styles.subtitle}>Campus Ride Sharing Platform</p>

        {/* Error message */}
        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        {/* Email field */}
        <div style={styles.field}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="your@campus.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* Password field */}
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <button onClick={handleLogin} style={styles.btn}>
          Login
        </button>

        <p style={styles.bottomText}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.linkText}>
            Register here
          </Link>
        </p>

        {/* Hint for evaluator */}
        <div style={styles.hint}>
          <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
            Demo credentials: ali@campus.edu / ali123
          </p>
        </div>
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
    maxWidth: "420px",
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
  hint: {
    marginTop: "20px",
    textAlign: "center",
  },
};

export default Login;
