import { createSlice } from "@reduxjs/toolkit";

// Sample rides so the app has data to show right away
const initialState = {
  rides: [
    {
      id: 1,
      driverName: "Ali Hassan",
      driverId: 1,
      pickup: "Gulshan-e-Iqbal",
      destination: "FAST University",
      departureTime: "2025-03-20T08:00",
      availableSeats: 3,
      vehicleType: "Car",
      contact: "0311-1234567",
      notes: "AC available. Ladies preferred.",
    },
    {
      id: 2,
      driverName: "Sara Khan",
      driverId: 2,
      pickup: "DHA Phase 6",
      destination: "FAST University",
      departureTime: "2025-03-20T07:30",
      availableSeats: 2,
      vehicleType: "Suzuki Alto",
      contact: "0322-9876543",
      notes: "Punctuality is important!",
    },
    {
      id: 3,
      driverName: "Ali Hassan",
      driverId: 1,
      pickup: "North Nazimabad",
      destination: "IBA Karachi",
      departureTime: "2025-03-21T09:00",
      availableSeats: 1,
      vehicleType: "Honda Civic",
      contact: "0311-1234567",
      notes: "Morning ride only.",
    },
  ],

  // Bookings: each entry = { rideId, userId, userName }
  bookings: [],

  // Ride Requests: students asking for a ride
  rideRequests: [],
};

const rideSlice = createSlice({
  name: "rides",
  initialState,
  reducers: {
    // POST A RIDE: Add a new ride object to the rides array
    addRide: (state, action) => {
      const newRide = {
        id: Date.now(),
        ...action.payload,
      };
      state.rides.push(newRide);
    },

    // BOOK A RIDE: Add a booking and reduce the seat count
    bookRide: (state, action) => {
      const { rideId, userId, userName } = action.payload;

      // Guard: don't allow double booking
      const alreadyBooked = state.bookings.some(
        (b) => b.rideId === rideId && b.userId === userId
      );
      if (alreadyBooked) return;

      // Add the booking record
      state.bookings.push({ rideId, userId, userName });

      // Find that ride and reduce available seats by 1
      const ride = state.rides.find((r) => r.id === rideId);
      if (ride && ride.availableSeats > 0) {
        ride.availableSeats = ride.availableSeats - 1;
      }
    },

    // REQUEST A RIDE: Student posts a ride request (not an offer)
    addRideRequest: (state, action) => {
      const newRequest = {
        id: Date.now(),
        ...action.payload,
      };
      state.rideRequests.push(newRequest);
    },
  },
});

export const { addRide, bookRide, addRideRequest } = rideSlice.actions;

export default rideSlice.reducer;
