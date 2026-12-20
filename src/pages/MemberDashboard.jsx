/* ============================================================
   ApexForge Consulting & Academy - Member Dashboard
   ============================================================ */

import { useEffect, useState } from "react";
import { authApi } from "../api";

export default function MemberDashboard({ user, logout, settings, adminView, onProfile }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [profile, setProfile] = useState({ displayName: user.displayName || "", email: user.email || "" });

  const tabs = adminView && user.role === "ADMIN"
    ? ["overview", "courses", "users", "inquiries", "content", "admin", "account"]
    : ["overview", "courses", "account"];

  const tabLabels = {
    overview: "Overview", courses: "My Courses", users: "Users",
    inquiries: "Inquiries", content: "Content", admin: "Admin", account: "Account",
  };

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">{adminView && user.role === "ADMIN" ? "Admin Dashboard" : "Member Dashboard"}</span>
        </nav>
        <h1 className="mb-4">{adminView && user.role === "ADMIN" ? "Admin Dashboard" : "Member Dashboard"}</h1>
        <p className="text-muted mb-4">Welcome back, {user.displayName || user.userId} ({user.role}).</p>

        <div className="tabs" aria-label="Dashboard sections">
          {tabs.map((k) => (
            <button key={k} className={`tab ${activeTab === k ? "active" : ""}`} onClick={() => setActiveTab(k)}>{tabLabels[k]}</button>
          ))}
        </div>

        <div className="mt-4">
          {activeTab === "overview" && (
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card-plain p-4">
                  <h5 className="h6 text-muted mb-2">Role</h5>
                  <div className="badge bg-primary">{user.role}</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card-plain p-4">
                  <h5 className="h6 text-muted mb-2">Member Since</h5>
                  <div className="text-muted">{new Date().toLocaleDateString()}</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card-plain p-4">
                  <h5 className="h6 text-muted mb-2">Status</h5>
                  <span className="badge bg-success">Active</span>
                </div>
              </div>
            </div>
          )}
          {activeTab === "account" && (
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="card-plain p-4">
                  <h3 className="h5 mb-3">Profile</h3>
                  <p><strong>User ID:</strong> {user.userId}</p>
                  <p><strong>Email:</strong> {user.email || "Not set"}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                  <p><strong>Display Name:</strong> {profile.displayName || "Not set"}</p>
                  <button className="btn btn-main mt-3" onClick={() => setActiveTab("account")}>Edit Profile</button>
                </div>
              </div>
            </div>
          )}
          {(activeTab === "courses" || activeTab === "users" || activeTab === "inquiries" || activeTab === "content" || activeTab === "admin") && (
            <div className="card-plain p-4 text-center py-5">
              <h3 className="h5">{tabLabels[activeTab]}</h3>
              <p className="text-muted">Feature coming in a future phase.</p>
            </div>
          )}
        </div>

        <div className="mt-4 text-center">
          <button className="btn btn-outline-danger" onClick={logout}>Log Out</button>
        </div>
      </div>
    </section>
  );
}
