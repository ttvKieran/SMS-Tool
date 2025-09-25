import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ThemeContextProvider from '../context/ThemeContext';
import Layout from '../components/Layout/Layout';
import ProtectedRoute from '../components/UI/ProtectedRoute';

import Login from '../pages/Login/Login';
import { ChangePassword, ChangePhone, Profile } from '../pages/Profile';
import History from '../pages/History/History';
import { SendOne, SendAll } from '../pages/SendMessage';

const AppRoute = () => {
  return (
    <ThemeContextProvider>
      <Router>
        <AuthProvider>
          <Routes>
            {/* Login route */}
            <Route path="/login" element={<Login />} />
            
            {/* Protected routes with Layout */}
            <Route path="/send-one" element={
              <ProtectedRoute>
                <Layout>
                  <SendOne />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/send-all" element={
              <ProtectedRoute>
                <Layout>
                  <SendAll />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/history" element={
              <ProtectedRoute>
                <Layout>
                  <History />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/change-password" element={
              <ProtectedRoute>
                <Layout>
                  <ChangePassword />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/change-phone" element={
              <ProtectedRoute>
                <Layout>
                  <ChangePhone />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/send-one" replace />} />
            <Route path="*" element={<Navigate to="/send-one" replace />} />
          </Routes>
        </AuthProvider>
      </Router>
    </ThemeContextProvider>
  );
};

export default AppRoute;
