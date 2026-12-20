/* ============================================================
   ApexForge Consulting & Academy - Account Page
   ============================================================ */

import { useEffect, useState } from "react";
import { authApi } from "../api";

export default function Account({ user, onProfile, logout }) {
  const [profile, setProfile] = useState({ displayName: user.displayName || "", email: user.email || "" });
  const [f, setF] = useState({ oldPassword: "", newPassword: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const saveProfile = async (e) => {
    e.preventDefault();
    setMsg(""); setErr("");
    try { const updated = await authApi.updateProfile(profile); onProfile(updated); setMsg("Profile saved."); }
    catch (error_) { setErr(error_.message); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(""); setErr("");
    try {
      await authApi.changePassword({ oldPassword: f.oldPassword, newPassword: f.newPassword });
      setMsg("Password changed.");
      setF({ oldPassword: "", newPassword: "" });
    } catch (error_) { setErr(error_.message); }
  };

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">Account</span>
        </nav>
        <h1 className="mb-4">Account Settings</h1>
        <div className="row g-4">
          <form onSubmit={saveProfile} className="card-plain col-lg-5">
            <h3 className="h5 mb-3">Member Profile</h3>
            <label className="form-label" htmlFor="profile-name">Display Name</label>
            <input id="profile-name" className="form-control mb-2" maxLength={60} value={profile.displayName} onChange={(e) => setProfile({ ...profile, displayName: e.target.value })} />
            <label className="form-label" htmlFor="profile-email">Email Address</label>
            <input id="profile-email" type="email" className="form-control mb-3" maxLength={180} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
            <button type="submit" className="btn btn-main">Save Profile</button>
            {msg && <output className="mt-2 small d-block text-success">{msg}</output>}
            {err && <div className="mt-2 alert alert-danger">{err}</div>}
          </form>
          <form onSubmit={submit} className="card-plain col-lg-5">
            <h3 className="h5 mb-3">Change Password</h3>
            <input type="password" className="form-control mb-2" placeholder="Current password" autoComplete="current-password" value={f.oldPassword} onChange={(e) => setF({ ...f, oldPassword: e.target.value })} required />
            <input type="password" className="form-control mb-2" placeholder="New password (8+ characters)" autoComplete="new-password" value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} minLength={8} required />
            <button type="submit" className="btn btn-main">Save Password</button>
            {msg && <output className="mt-2 small d-block text-success">{msg}</output>}
            {err && <div className="mt-2 alert alert-danger">{err}</div>}
          </form>
        </div>
        <div className="mt-4 text-center">
          <button className="btn btn-outline-danger" onClick={logout}>Log Out</button>
        </div>
      </div>
    </section>
  );
}
