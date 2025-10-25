import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ManageMembers from './pages/ManageMembers';
import ScheduleMeetings from './pages/ScheduleMeetings';
import Events from './pages/Events';
import Announcements from './pages/Announcements';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        <Login onLogin={handleLogin} />
      </AnimatePresence>
    );
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/members" element={<ManageMembers />} />
            <Route path="/meetings" element={<ScheduleMeetings />} />
            <Route path="/events" element={<Events />} />
            <Route path="/announcements" element={<Announcements />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </Router>
  );
}

export default App;