import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { changePassword } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Not logged in: show login wall
  if (!loggedInUser) {
    return (
      <div style={styles.page}>
        <div style={styles.loginWall}>
          <h2 style={{ color: "#e94560" }}>🔒 Login Required</h2>
          <p style={{ color: "#c8d6e5" }}>
            You must be logged in to change your password.
          </p>
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  function handleChangePassword() {
    setErrorMsg("");
    setSuccessMsg("");

    // Check if current password matches
    if (currentPassword !== loggedInUser.password) {
      setErrorMsg("Current password is incorrect.");
      return;
    }

    // Check new password length
    if (newPassword.length < 4) {
      setErrorMsg("New password must be at least 4 characters.");
      return;
    }

    // Check if new and confirm match
    if (newPassword !== confirmPassword) {
      setErrorMsg("New password and confirm password do not match.");
      return;
    }

    // Dispatch changePassword action
    dispatch(changePassword({ newPassword }));
    setSuccessMsg("Password changed successfully! ✅");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔑 Change Password</h2>
        <p style={styles.subtitle}>Update your account password</p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}
        {successMsg && <p style={styles.success}>{successMsg}</p>}

        <div style={styles.field}>
          <label style={styles.label}>Current Password</label>
          <input
            type="password"
            placeholder="Enter your current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Confirm New Password</label>
          <input
            type="password"
            placeholder="Repeat new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <button onClick={handleChangePassword} style={styles.btn}>
          Update Password
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f0f1a",
    minHeight: "100vh",
    padding: "30px 24px",
    maxWidth: "480px",
    margin: "0 auto",
  },
  loginWall: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "40px",
    textAlign: "center",
    marginTop: "60px",
  },
  loginBtn: {
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    padding: "10px 28px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "16px",
    fontSize: "15px",
  },
  card: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "36px",
    border: "1px solid #0f3460",
  },
  title: {
    color: "#e94560",
    fontSize: "24px",
    marginBottom: "6px",
  },
  subtitle: {
    color: "#888",
    fontSize: "13px",
    marginBottom: "24px",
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
};

export default ChangePassword;
