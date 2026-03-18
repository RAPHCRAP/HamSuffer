import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the Navbar component
import Navbar from "./components/Navbar";

// Import all pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AllRides from "./pages/AllRides";
import RideDetails from "./pages/RideDetails";
import PostRide from "./pages/PostRide";
import RequestRide from "./pages/RequestRide";
import MyBookings from "./pages/MyBookings";
import ChangePassword from "./pages/ChangePassword";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    // BrowserRouter enables client-side navigation (no page reload)
    <BrowserRouter>
      {/* Navbar is shown on every page */}
      <Navbar />

      {/* Routes defines which page to show based on the URL */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/all-rides" element={<AllRides />} />
        <Route path="/ride/:id" element={<RideDetails />} />
        <Route path="/post-ride" element={<PostRide />} />
        <Route path="/request-ride" element={<RequestRide />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/user-profile/:userId" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// ali@campus.edu
// ali123