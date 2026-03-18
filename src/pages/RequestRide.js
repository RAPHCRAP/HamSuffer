import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addRideRequest } from "../redux/rideSlice";

function RequestRide() {
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const rideRequests = useSelector((state) => state.rides.rideRequests);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Not logged in: show login wall
  if (!loggedInUser) {
    return (
      <div style={styles.page}>
        <div style={styles.loginWall}>
          <h2 style={{ color: "#e94560" }}>🔒 Login Required</h2>
          <p style={{ color: "#c8d6e5" }}>
            You must be logged in to request a ride.
          </p>
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  function handleRequest() {
    if (!pickup || !destination || !preferredTime) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    dispatch(
      addRideRequest({
        requesterName: loggedInUser.name,
        requesterId: loggedInUser.id,
        pickup,
        destination,
        preferredTime,
        notes,
      })
    );

    alert("Ride request posted! Drivers will contact you. ✅");
    setPickup("");
    setDestination("");
    setPreferredTime("");
    setNotes("");
    setErrorMsg("");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>✋ Request a Ride</h2>
        <p style={styles.subtitle}>
          Post a request and let drivers come to you
        </p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        <div style={styles.field}>
          <label style={styles.label}>Pickup Location *</label>
          <input
            type="text"
            placeholder="Where do you need pickup from?"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Destination *</label>
          <input
            type="text"
            placeholder="Where are you going?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Preferred Time *</label>
          <input
            type="datetime-local"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Notes</label>
          <textarea
            placeholder="Any special requirements..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ ...styles.input, height: "80px", resize: "vertical" }}
          />
        </div>

        <button onClick={handleRequest} style={styles.btn}>
          Post Request
        </button>
      </div>

      {/* Show all ride requests */}
      {rideRequests.length > 0 && (
        <div style={styles.requestsSection}>
          <h3 style={styles.requestsTitle}>📋 All Ride Requests</h3>
          {rideRequests.map((req) => (
            <div key={req.id} style={styles.requestCard}>
              <p style={styles.reqRoute}>
                📍 {req.pickup} → {req.destination}
              </p>
              <p style={styles.reqInfo}>
                <strong>Requested by:</strong> {req.requesterName}
              </p>
              <p style={styles.reqInfo}>
                <strong>Preferred Time:</strong>{" "}
                {new Date(req.preferredTime).toLocaleString()}
              </p>
              {req.notes && (
                <p style={styles.reqInfo}>
                  <strong>Notes:</strong> {req.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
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
    marginBottom: "24px",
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
  requestsSection: {
    marginTop: "16px",
  },
  requestsTitle: {
    color: "#c8d6e5",
    marginBottom: "14px",
    fontSize: "18px",
  },
  requestCard: {
    backgroundColor: "#16213e",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "12px",
    border: "1px solid #0f3460",
  },
  reqRoute: {
    color: "#e94560",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  reqInfo: {
    color: "#c8d6e5",
    fontSize: "13px",
    margin: "4px 0",
  },
};

export default RequestRide;
