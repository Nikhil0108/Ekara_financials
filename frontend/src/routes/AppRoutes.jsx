// src/routes/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Onboarding from '../pages/Onboarding';
import Login from '../pages/Auth/Login';
import Signup from '../pages/Auth/Signup';
import Marketplace from '../pages/Marketplace';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/goals" element={<div>Goals Page</div>} />
        <Route path="/bills" element={<div>Bills Page</div>} />
        <Route path="/profile" element={<div>Profile Page</div>} />
      </Route>
      <Route path="*" element={<Login />} />
    </Routes>
  );
}