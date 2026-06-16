import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, ProtectedRoute } from './context/AuthContext';
import Navbar from './components/Navbar';

import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

import Dashboard from './pages/User/Dashboard';
import MovieCatalog from './pages/User/MovieCatalog';
import MovieDetails from './pages/User/MovieDetails';
import LocationSelection from './pages/User/LocationSelection';
import TheatreSelection from './pages/User/TheatreSelection';
import ScreenSelection from './pages/User/ScreenSelection';
import ShowtimeSelection from './pages/User/ShowtimeSelection';
import SeatSelection from './pages/User/SeatSelection';
import BookingSummary from './pages/User/BookingSummary';
import BookingConfirmation from './pages/User/BookingConfirmation';
import Profile from './pages/User/Profile';
import Settings from './pages/User/Settings';
import BookingHistory from './pages/User/BookingHistory';

import OwnerDashboard from './pages/Owner/Dashboard';
import AddEditMovie from './pages/Owner/AddEditMovie';
import ManageShows from './pages/Owner/ManageShows';
import ViewBookings from './pages/Owner/ViewBookings';
import ScreenManagement from './pages/Owner/ScreenManagement';
import SeatConfig from './pages/Owner/SeatConfig';

import AdminDashboard from './pages/Admin/Dashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import ManageTheatres from './pages/Admin/ManageTheatres';
import ApproveTheatres from './pages/Admin/ApproveTheatres';
import Reports from './pages/Admin/Reports';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<div style={{padding:20}}>Welcome to CineVerse (static UI). <Link to="/movies">Browse movies</Link></div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/movies" element={<MovieCatalog />} />
          <Route path="/movies/:id" element={<MovieDetails />} />

          <Route path="/select-location/:showId" element={<LocationSelection />} />
          <Route path="/select-theatre/:showId/:locationId" element={<TheatreSelection />} />
          <Route path="/select-screen/:showId/:theatreId" element={<ScreenSelection />} />
          <Route path="/select-showtime/:showId/:theatreId/:screenName" element={<ShowtimeSelection />} />
          <Route path="/select-seats/:showId" element={<SeatSelection />} />
          <Route path="/booking-summary/:showId" element={<BookingSummary />} />
          <Route path="/booking-confirmation/:showId" element={<BookingConfirmation />} />

          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />

          <Route path="/owner" element={<ProtectedRoute roles={["owner"]}><OwnerDashboard /></ProtectedRoute>} />
          <Route path="/owner/add-movie" element={<ProtectedRoute roles={["owner"]}><AddEditMovie /></ProtectedRoute>} />
          <Route path="/owner/manage-shows" element={<ProtectedRoute roles={["owner"]}><ManageShows /></ProtectedRoute>} />
          <Route path="/owner/bookings" element={<ProtectedRoute roles={["owner"]}><ViewBookings /></ProtectedRoute>} />

          <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><ManageUsers /></ProtectedRoute>} />
          <Route path="/admin/theatres" element={<ProtectedRoute roles={["admin"]}><ManageTheatres /></ProtectedRoute>} />
          <Route path="/admin/approvals" element={<ProtectedRoute roles={["admin"]}><ApproveTheatres /></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute roles={["admin"]}><Reports /></ProtectedRoute>} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
