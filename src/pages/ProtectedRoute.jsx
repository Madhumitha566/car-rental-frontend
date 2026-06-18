import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const getUserRoleFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  
  try {
  
    const payloadBase64 = token.split('.')[1]; 
    const decodedJson = JSON.parse(atob(payloadBase64));
    return decodedJson.role; 
  } catch (error) {
    console.error("Failed parsing authentication token footprint:", error);
    return null;
  }
};

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = getUserRoleFromToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to={userRole === 'owner' ? '/change-role' : '/'} replace />;
  }
  return <Outlet/>
};

export default ProtectedRoute;