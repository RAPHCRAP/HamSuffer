import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { bookRide } from "../redux/rideSlice";

function RideDetails() {
  // useParams reads the :id from the URL e.g. /ride/123
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get current ride, logged-in user, and bookings from Redux
  const rides = useSelector((state) => state.rides.rides);
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const bookings = useSelector((state) => state.rides.bookings);

  // Convert id from string (URL) to number to find the ride
  const ride = rides.find((r) => r.id === parseInt(id));

  // Check if this user already booked this ride
  const alreadyBooked = bookings.some(
    (b) =>
      b.rideId === parseInt(id) && loggedInUser && b.userId === loggedInUser.id
  );

  // If ride not found, show a message
  if (!ride) {
    return (
      <div style={styles.page}>
        <p style={{ color: "#e94560" }}>Ride not found.</p>
      </div>
    );
  }

  function handleBook() {
    // Must be logged in to book
    if (!loggedInUser) {
      alert("Please login to book a ride.");
      navigate("/login");
      return;
    }

    // Can't book your own ride
    if (ride.driverId === loggedInUser.id) {
      alert("You cannot book your own ride.");
      return;
    }

    // Can't book if no seats
    if (ride.availableSeats === 0) {
      alert("Sorry, no seats available.");
      return;
    }

    // Dispatch the bookRide action
    dispatch(
      bookRide({
        rideId: ride.id,
        userId: loggedInUser.id,
        userName: loggedInUser.name,
      })
    );

    alert("Ride booked successfully! 🎉");
  }

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        ← Back
      </button>

      <div style={styles.card}>
        <h2 style={styles.title}>
          📍 {ride.pickup} → {ride.destination}
        </h2>

        <div style={styles.grid}>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Driver</span>
            <span style={styles.detailValue}>{ride.driverName}</span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Departure Time</span>
            <span style={styles.detailValue}>
              {new Date(ride.departureTime).toLocaleString()}
            </span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Vehicle</span>
            <span style={styles.detailValue}>{ride.vehicleType}</span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Available Seats</span>
            <span
              style={{
                ...styles.detailValue,
                color: ride.availableSeats > 0 ? "#2ecc71" : "#e74c3c",
              }}
            >
              {ride.availableSeats}
            </span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Contact</span>
            <span style={styles.detailValue}>{ride.contact}</span>
          </div>
        </div>

        {ride.notes && (
          <div style={styles.notesBox}>
            <strong style={{ color: "#c8d6e5" }}>📝 Notes:</strong>
            <p style={{ color: "#aaa", marginTop: "6px" }}>{ride.notes}</p>
          </div>
        )}

        {/* Book button */}
        <div style={styles.actionRow}>
          {alreadyBooked ? (
            <p style={styles.bookedMsg}>✅ You have already booked this ride</p>
          ) : (
            <button onClick={handleBook} style={styles.bookBtn}>
              {loggedInUser ? "Book This Ride" : "Login to Book"}
            </button>
          )}

          {/* Link to driver's profile page */}
          <Link to={`/user-profile/${ride.driverId}`} style={styles.profileLink}>
            👤 View Driver Profile
          </Link>
        </div>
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
  card: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "30px",
    border: "1px solid #0f3460",
  },
  title: {
    color: "#e94560",
    fontSize: "22px",
    marginBottom: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "20px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  detailLabel: {
    color: "#888",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  detailValue: {
    color: "#c8d6e5",
    fontSize: "15px",
    fontWeight: "500",
  },
  notesBox: {
    backgroundColor: "#0f3460",
    borderRadius: "8px",
    padding: "14px",
    marginBottom: "20px",
  },
  actionRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    marginTop: "10px",
  },
  bookBtn: {
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    padding: "12px 28px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },
  bookedMsg: {
    color: "#2ecc71",
    fontWeight: "bold",
    fontSize: "14px",
  },
  profileLink: {
    color: "#f5a623",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "14px",
  },
};

export default RideDetails;
