import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import Account from "./pages/Account";
import Layout from "./components/layout/Layout";
import Stairs from "./components/common/Stairs";
import Pricing from "./pages/Pricing";


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Only show Stairs animation on Home page when NOT logged in
  const showStairs = location.pathname === "/" && !user;

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/me`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          localStorage.removeItem("accessToken");
        }
      } catch (err) {
        console.error(err);
      }
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dark-bg">
        <div className="w-16 h-16 border-4 border-neon-green border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {/* Stairs animation only on Home page when logged out */}
      {showStairs && <Stairs />}

      <Routes>
        {/* PUBLIC ROUTES - Home page accessible to everyone */}
        <Route path="/" element={<Home user={user} />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route
          path="/login"
          element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" replace />}
        />

        {/* PROTECTED ROUTES - Require authentication */}
        <Route
          element={user ? <Layout user={user} setUser={setUser} /> : <Navigate to="/login" replace />}
        >
          <Route path="/dashboard" element={<Dashboard user={user} setUser={setUser} />} />
          <Route path="/chat" element={<Chat user={user} />} />
          <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
          <Route path="/account" element={<Account user={user} setUser={setUser} />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
