import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function UserProfile() {
  // Get userId from the URL: /user-profile/:userId
  const { userId } = useParams();
  const navigate = useNavigate();

  // Get all users and rides from Redux
  const users = useSelector((state) => state.user.users);
  const rides = useSelector((state) => state.rides.rides);

  // Find the user by matching id (URL gives string, so convert with parseInt)
  const profileUser = users.find((u) => u.id === parseInt(userId));

  // Find all rides posted by this user
  const userRides = rides.filter((r) => r.driverId === parseInt(userId));

  // If user not found
  if (!profileUser) {
    return (
      <div style={styles.page}>
        <p style={{ color: "#e94560", fontSize: "18px" }}>User not found.</p>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        ← Back
      </button>

      {/* Profile card */}
      <div style={styles.profileCard}>
        {/* Avatar circle */}
        <div style={styles.avatar}>
          {profileUser.name.charAt(0).toUpperCase()}
        </div>

        <h2 style={styles.name}>{profileUser.name}</h2>
        <p style={styles.email}>✉️ {profileUser.email}</p>

        {profileUser.phone && (
          <p style={styles.detail}>📞 {profileUser.phone}</p>
        )}

        {profileUser.bio && (
          <div style={styles.bioBox}>
            <strong style={{ color: "#c8d6e5", display: "block", marginBottom: "6px" }}>
              About
            </strong>
            <p style={{ color: "#aaa", margin: 0 }}>{profileUser.bio}</p>
          </div>
        )}
      </div>

      {/* Rides by this user */}
      <div style={styles.ridesSection}>
        <h3 style={styles.ridesTitle}>
          🚗 Rides Posted by {profileUser.name}
        </h3>

        {userRides.length === 0 ? (
          <p style={{ color: "#888" }}>This user has not posted any rides.</p>
        ) : (
          userRides.map((ride) => (
            <div key={ride.id} style={styles.rideCard}>
              <p style={styles.rideRoute}>
                📍 {ride.pickup} → {ride.destination}
              </p>
              <p style={styles.rideInfo}>
                <strong>Departure:</strong>{" "}
                {new Date(ride.departureTime).toLocaleString()}
              </p>
              <p style={styles.rideInfo}>
                <strong>Seats:</strong> {ride.availableSeats} available
              </p>
              <Link to={`/ride/${ride.id}`} style={styles.viewLink}>
                View Details →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f0f1a",
    minHeight: "100vh",
    padding: "30px 24px",
    maxWidth: "700px",
    margin: "0 auto",
  },
  backBtn: {
    backgroundColor: "transparent",
    color: "#c8d6e5",
    border: "1px solid #555",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  profileCard: {
    backgroundColor: "#16213e",
    borderRadius: "14px",
    padding: "36px",
    textAlign: "center",
    border: "1px solid #0f3460",
    marginBottom: "24px",
  },
  avatar: {
    width: "80px",
    height: "80px",
    backgroundColor: "#e94560",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    color: "white",
    fontWeight: "bold",
    margin: "0 auto 16px auto",
  },
  name: {
    color: "#fff",
    fontSize: "24px",
    marginBottom: "6px",
  },
  email: {
    color: "#888",
    fontSize: "14px",
    marginBottom: "8px",
  },
  detail: {
    color: "#c8d6e5",
    fontSize: "14px",
    marginBottom: "8px",
  },
  bioBox: {
    backgroundColor: "#0f3460",
    borderRadius: "8px",
    padding: "14px",
    textAlign: "left",
    marginTop: "16px",
  },
  ridesSection: {
    marginTop: "6px",
  },
  ridesTitle: {
    color: "#c8d6e5",
    fontSize: "18px",
    marginBottom: "16px",
    borderBottom: "2px solid #0f3460",
    paddingBottom: "8px",
  },
  rideCard: {
    backgroundColor: "#16213e",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "12px",
    border: "1px solid #0f3460",
  },
  rideRoute: {
    color: "#e94560",
    fontWeight: "bold",
    marginBottom: "8px",
    fontSize: "15px",
  },
  rideInfo: {
    color: "#c8d6e5",
    fontSize: "13px",
    margin: "4px 0",
  },
  viewLink: {
    display: "inline-block",
    marginTop: "10px",
    color: "#f5a623",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "13px",
  },
};

export default UserProfile;
