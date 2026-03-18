import React from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

function MyBookings() {
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const bookings = useSelector((state) => state.rides.bookings);
  const rides = useSelector((state) => state.rides.rides);
  const navigate = useNavigate();

  // Not logged in: redirect to login
  if (!loggedInUser) {
    return (
      <div style={styles.page}>
        <div style={styles.loginWall}>
          <h2 style={{ color: "#e94560" }}>🔒 Login Required</h2>
          <p style={{ color: "#c8d6e5" }}>
            You must be logged in to view your bookings.
          </p>
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Filter bookings that belong to the logged-in user
  const myBookings = bookings.filter((b) => b.userId === loggedInUser.id);

  // For each booking, find the full ride details
  const bookedRides = myBookings.map((booking) => {
    const ride = rides.find((r) => r.id === booking.rideId);
    return { booking, ride };
  });

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>📋 My Bookings</h2>
      <p style={styles.subtitle}>
        Rides you have booked — {myBookings.length} booking(s)
      </p>

      {bookedRides.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={{ color: "#888", fontSize: "16px" }}>
            You haven't booked any rides yet.
          </p>
          <Link to="/all-rides" style={styles.browseLink}>
            Browse Available Rides →
          </Link>
        </div>
      ) : (
        bookedRides.map(({ booking, ride }) => {
          // If ride data is missing (shouldn't happen but just in case)
          if (!ride) return null;

          return (
            <div key={booking.rideId + booking.userId} style={styles.card}>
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
                <strong>Contact:</strong> {ride.contact}
              </p>

              <div style={styles.cardActions}>
                <Link to={`/ride/${ride.id}`} style={styles.detailsLink}>
                  View Full Details →
                </Link>
                <span style={styles.bookedBadge}>✅ Booked</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0f0f1a",
    minHeight: "100vh",
    padding: "30px 24px",
    maxWidth: "800px",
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
  emptyBox: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "40px",
    textAlign: "center",
  },
  browseLink: {
    display: "inline-block",
    marginTop: "12px",
    color: "#e94560",
    textDecoration: "none",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#16213e",
    border: "1px solid #0f3460",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "16px",
  },
  route: {
    color: "#e94560",
    marginBottom: "12px",
    fontSize: "17px",
  },
  info: {
    color: "#c8d6e5",
    fontSize: "14px",
    margin: "5px 0",
  },
  cardActions: {
    marginTop: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
  },
  detailsLink: {
    color: "#f5a623",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "13px",
  },
  bookedBadge: {
    backgroundColor: "#1a4a1a",
    color: "#2ecc71",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },
};

export default MyBookings;
