import React from "react";
import { useNavigate } from "react-router-dom";

// RideCard is a reusable component that shows a summary of one ride
// It receives the ride object as a "prop"
function RideCard({ ride }) {
  const navigate = useNavigate();

  // When user clicks "View Details", go to that ride's detail page
  function goToDetails() {
    navigate(`/ride/${ride.id}`);
  }

  return (
    <div style={styles.card}>
      {/* Route info */}
      <h3 style={styles.route}>
        📍 {ride.pickup} → {ride.destination}
      </h3>

      <p style={styles.info}>
        <strong>Driver:</strong> {ride.driverName}
      </p>
      <p style={styles.info}>
        <strong>Departure:</strong>{" "}
        {new Date(ride.departureTime).toLocaleString()}
      </p>
      <p style={styles.info}>
        <strong>Vehicle:</strong> {ride.vehicleType}
      </p>
      <p style={styles.info}>
        <strong>Seats Available:</strong>{" "}
        <span
          style={{
            color: ride.availableSeats > 0 ? "#2ecc71" : "#e74c3c",
            fontWeight: "bold",
          }}
        >
          {ride.availableSeats}
        </span>
      </p>

      <button onClick={goToDetails} style={styles.detailsBtn}>
        View Details →
      </button>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#16213e",
    border: "1px solid #0f3460",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },
  route: {
    color: "#e94560",
    marginBottom: "10px",
    fontSize: "17px",
  },
  info: {
    color: "#c8d6e5",
    fontSize: "14px",
    margin: "5px 0",
  },
  detailsBtn: {
    marginTop: "12px",
    backgroundColor: "#0f3460",
    color: "#e94560",
    border: "1px solid #e94560",
    padding: "8px 18px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
  },
};

export default RideCard;
