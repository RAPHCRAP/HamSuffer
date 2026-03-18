import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/userSlice";

function Navbar() {
  // Get the currently logged-in user from Redux
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // When logout is clicked, dispatch the logout action and go to login
  function handleLogout() {
    dispatch(logoutUser());
    navigate("/login");
  }

  return (
    <nav style={styles.navbar}>
      {/* App Name / Logo */}
      <Link to="/" style={styles.logo}>
        🚗 HamSuffer
      </Link>

      {/* Navigation Links */}
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/all-rides" style={styles.link}>
          All Rides
        </Link>

        {/* Show these links only if user is logged in */}
        {loggedInUser && (
          <>
            <Link to="/post-ride" style={styles.link}>
              Post Ride
            </Link>
            <Link to="/request-ride" style={styles.link}>
              Request Ride
            </Link>
            <Link to="/my-bookings" style={styles.link}>
              My Bookings
            </Link>
            <Link to="/change-password" style={styles.link}>
              Change Password
            </Link>
          </>
        )}

        {/* If logged in: show username + logout. If not: show login/register */}
        {loggedInUser ? (
          <div style={styles.userSection}>
            <span style={styles.username}>👤 {loggedInUser.name}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>
            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// Inline styles to keep things simple and visible
const styles = {
  navbar: {
    backgroundColor: "#1a1a2e",
    padding: "12px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
  },
  logo: {
    color: "#e94560",
    fontSize: "22px",
    fontWeight: "bold",
    textDecoration: "none",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  link: {
    color: "#c8d6e5",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  username: {
    color: "#f5a623",
    fontSize: "14px",
    fontWeight: "bold",
  },
  logoutBtn: {
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    padding: "6px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
};

export default Navbar;
