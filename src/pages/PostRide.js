import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addRide } from "../redux/rideSlice";

function PostRide() {
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [availableSeats, setAvailableSeats] = useState(1);
  const [vehicleType, setVehicleType] = useState("");
  const [contact, setContact] = useState(loggedInUser ? loggedInUser.phone : "");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // If not logged in, show message and redirect option
  if (!loggedInUser) {
    return (
      <div style={styles.page}>
        <div style={styles.loginWall}>
          <h2 style={{ color: "#e94560" }}>🔒 Login Required</h2>
          <p style={{ color: "#c8d6e5" }}>
            You must be logged in to post a ride.
          </p>
          <button
            onClick={() => navigate("/login")}
            style={styles.loginBtn}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  function handlePostRide() {
    // Validate required fields
    if (!pickup || !destination || !departureTime || !vehicleType || !contact) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    // Dispatch addRide with all the ride data
    dispatch(
      addRide({
        driverName: loggedInUser.name,
        driverId: loggedInUser.id,
        pickup,
        destination,
        departureTime,
        availableSeats: parseInt(availableSeats),
        vehicleType,
        contact,
        notes,
      })
    );

    alert("Ride posted successfully! 🚗");
    navigate("/all-rides");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>📢 Post a Ride</h2>
        <p style={styles.subtitle}>Offer your seats to fellow students</p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        <div style={styles.field}>
          <label style={styles.label}>Pickup Location *</label>
          <input
            type="text"
            placeholder="e.g. DHA Phase 6"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Destination *</label>
          <input
            type="text"
            placeholder="e.g. FAST University"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Departure Time *</label>
          <input
            type="datetime-local"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Available Seats *</label>
          <input
            type="number"
            min="1"
            max="10"
            value={availableSeats}
            onChange={(e) => setAvailableSeats(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Vehicle Type *</label>
          <input
            type="text"
            placeholder="e.g. Honda Civic, Suzuki Alto"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Contact Number *</label>
          <input
            type="text"
            placeholder="03XX-XXXXXXX"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Notes / Description</label>
          <textarea
            placeholder="Any special instructions, preferences..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ ...styles.input, height: "90px", resize: "vertical" }}
          />
        </div>

        <button onClick={handlePostRide} style={styles.btn}>
          Post Ride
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
    maxWidth: "600px",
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

export default PostRide;
