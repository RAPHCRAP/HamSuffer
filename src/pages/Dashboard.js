import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import RideCard from "../components/RideCard";

function Dashboard() {
  // Get logged-in user and rides from Redux store
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const rides = useSelector((state) => state.rides.rides);

  // Show only the latest 3 rides on the dashboard
  const recentRides = rides.slice(-3).reverse();

  return (
    <div style={styles.page}>
      {/* Welcome banner */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>🚗 Welcome to HamSuffer</h1>
        <p style={styles.heroSubtitle}>
          Campus ride sharing — find your ride or offer one!
        </p>

        {loggedInUser ? (
          <p style={styles.welcomeUser}>
            Hello, <strong>{loggedInUser.name}</strong>! Ready to roll?
          </p>
        ) : (
          <div style={styles.ctaButtons}>
            <Link to="/login" style={styles.primaryBtn}>
              Login
            </Link>
            <Link to="/register" style={styles.secondaryBtn}>
              Register
            </Link>
          </div>
        )}
      </div>

      {/* Quick action cards */}
      <div style={styles.actionsGrid}>
        <Link to="/all-rides" style={styles.actionCard}>
          <span style={styles.actionIcon}>🔍</span>
          <h3 style={styles.actionTitle}>Browse Rides</h3>
          <p style={styles.actionDesc}>Find available rides on campus</p>
        </Link>

        <Link to="/post-ride" style={styles.actionCard}>
          <span style={styles.actionIcon}>📢</span>
          <h3 style={styles.actionTitle}>Post a Ride</h3>
          <p style={styles.actionDesc}>Offer seats in your vehicle</p>
        </Link>

        <Link to="/request-ride" style={styles.actionCard}>
          <span style={styles.actionIcon}>✋</span>
          <h3 style={styles.actionTitle}>Request Ride</h3>
          <p style={styles.actionDesc}>Ask the community for a ride</p>
        </Link>

        <Link to="/my-bookings" style={styles.actionCard}>
          <span style={styles.actionIcon}>📋</span>
          <h3 style={styles.actionTitle}>My Bookings</h3>
          <p style={styles.actionDesc}>View rides you've booked</p>
        </Link>
      </div>

      {/* Recent rides section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Ride Offers</h2>
        {recentRides.length === 0 ? (
          <p style={styles.emptyMsg}>No rides posted yet.</p>
        ) : (
          recentRides.map((ride) => <RideCard key={ride.id} ride={ride} />)
        )}

        <Link to="/all-rides" style={styles.viewAllBtn}>
          View All Rides →
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f0f1a",
    minHeight: "100vh",
    padding: "30px 24px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  hero: {
    textAlign: "center",
    padding: "50px 20px",
    backgroundColor: "#16213e",
    borderRadius: "14px",
    marginBottom: "30px",
    border: "1px solid #0f3460",
  },
  heroTitle: {
    color: "#e94560",
    fontSize: "32px",
    marginBottom: "10px",
  },
  heroSubtitle: {
    color: "#c8d6e5",
    fontSize: "16px",
    marginBottom: "16px",
  },
  welcomeUser: {
    color: "#f5a623",
    fontSize: "16px",
  },
  ctaButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    marginTop: "16px",
  },
  primaryBtn: {
    backgroundColor: "#e94560",
    color: "white",
    padding: "10px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    color: "#e94560",
    padding: "10px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
    border: "2px solid #e94560",
  },
  actionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "30px",
  },
  actionCard: {
    backgroundColor: "#16213e",
    border: "1px solid #0f3460",
    borderRadius: "12px",
    padding: "24px 16px",
    textAlign: "center",
    textDecoration: "none",
    display: "block",
    transition: "border-color 0.2s",
  },
  actionIcon: {
    fontSize: "32px",
    display: "block",
    marginBottom: "10px",
  },
  actionTitle: {
    color: "#e94560",
    fontSize: "15px",
    marginBottom: "6px",
  },
  actionDesc: {
    color: "#888",
    fontSize: "12px",
  },
  section: {
    marginTop: "10px",
  },
  sectionTitle: {
    color: "#c8d6e5",
    fontSize: "20px",
    marginBottom: "16px",
    borderBottom: "2px solid #0f3460",
    paddingBottom: "8px",
  },
  emptyMsg: {
    color: "#888",
    fontStyle: "italic",
  },
  viewAllBtn: {
    display: "inline-block",
    marginTop: "16px",
    color: "#e94560",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "14px",
  },
};

export default Dashboard;
