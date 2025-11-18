import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './components/Dashboard';
import Home from './pages/Home';
import PublicCVView from './pages/PublicCVView.js'; 
// Dans src/App.js ou src/index.js
import './styles/print.css'; // ✅ AJOUTER CETTE LIGNE

// 🔒 Protected Route
const ProtectedRoute = ({ children, token }) => {
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('access_token') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('access_token', token);
    } else {
      localStorage.removeItem('access_token');
    }
  }, [token]);

  return (
    <GoogleOAuthProvider clientId="638012822623-a41joomsaj86l7it7uik0o8hdanfr8t1.apps.googleusercontent.com">
      <Router>
        <Routes>
          {/* Default Route */}
          <Route 
            path="/" 
            element={token ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} 
          />

          {/* Auth Routes */}
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route path="/signup" element={<Signup setToken={setToken} />} />
        <Route path="/share/:token" element={<PublicCVView />} />  {/* ✅ Route publique */}

          {/* Home (Protected) */}
          <Route
            path="/home"
            element={
              <ProtectedRoute token={token}>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Dashboard (Protected) - Utilise :id pas :resumeId */}
          <Route
            path="/dashboard/:id"
            element={
              <ProtectedRoute token={token}>
                <Dashboard setToken={setToken} />
              </ProtectedRoute>
            }
          />

          {/* 404 Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;