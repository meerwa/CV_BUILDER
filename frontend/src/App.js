import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './components/Dashboard';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  return (
    <GoogleOAuthProvider clientId="638012822623-a41joomsaj86l7it7uik0o8hdanfr8t1.apps.googleusercontent.com">
      <Router>
        <Routes>
          <Route path="/" element={token ? <Dashboard setToken={setToken} /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route path="/signup" element={<Signup setToken={setToken} />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
