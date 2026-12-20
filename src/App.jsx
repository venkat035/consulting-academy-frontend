/* ============================================================
   ApexForge Consulting & Academy - Main Application
   React Router for public + member routes
   ============================================================ */

import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  api,
  authApi,
  contentApi,
} from "./api";

/* ------------------------------------------------------------------ */
/*  Pages                                                             */
/* ------------------------------------------------------------------ */
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import CaseStudies from "./pages/CaseStudies";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import MemberDashboard from "./pages/MemberDashboard";

/* ------------------------------------------------------------------ */
/*  App Root                                                          */
/* ------------------------------------------------------------------ */

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; }
  });
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  const logout = () => { localStorage.clear(); setUser(null); };

  useEffect(() => {
    const loadSettings = async () => {
      try { const data = await contentApi.getSettings(); setSettings(data || {}); } catch { /* silent */ }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!user) return;
    if (!localStorage.getItem("token")) { logout(); return; }
    authApi.me().catch((err) => {
      if (err?.status === 401) logout();
    });
  }, [user]);

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
        <div className="spinner" role="status" aria-label="Loading">Loading</div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home settings={settings} />} />
        <Route path="/services" element={<Services settings={settings} />} />
        <Route path="/services/:slug" element={<ServiceDetail settings={settings} />} />
        <Route path="/case-studies" element={<CaseStudies settings={settings} />} />
        <Route path="/blog" element={<Blog settings={settings} />} />
        <Route path="/contact" element={<Contact settings={settings} />} />
        <Route path="/booking" element={<Booking settings={settings} />} />

        {/* Auth routes */}
        <Route path="/login" element={<Auth mode="login" settings={settings} onAuth={(u) => { localStorage.setItem("token", u.token); localStorage.setItem("user", JSON.stringify(u)); setUser(u); }} />} />
        <Route path="/signup" element={<Auth mode="signup" settings={settings} onAuth={(u) => { localStorage.setItem("token", u.token); localStorage.setItem("user", JSON.stringify(u)); setUser(u); }} />} />
        <Route path="/forgot-password" element={<Auth mode="forgot" settings={settings} onAuth={() => {}} />} />
        <Route path="/reset-password" element={<Auth mode="reset" settings={settings} onAuth={() => {}} />} />

        {/* Protected routes */}
        <Route path="/account" element={user ? <Account user={user} onProfile={(updated) => setUser({ ...user, ...updated })} logout={logout} /> : <Navigate to="/login" replace />} />
        <Route path="/dashboard" element={user ? <MemberDashboard user={user} logout={logout} settings={settings} onProfile={(updated) => setUser({ ...user, ...updated })} /> : <Navigate to="/login" replace />} />
        <Route path="/admin" element={user && user.role === "ADMIN" ? <MemberDashboard user={user} logout={logout} settings={settings} adminView onProfile={(updated) => setUser({ ...user, ...updated })} /> : <Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
