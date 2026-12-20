/* ============================================================
   ApexForge Consulting & Academy - Auth Page
   ============================================================ */

import { useEffect, useState } from "react";
import { authApi } from "../api";

const ICONS = {
  "Custom Software Development": "💻",
  "Full-Stack Web Development": "🌐",
  "Java and Spring Boot Development": "☕",
  "React Frontend Development": "⚛️",
  "Cloud and DevOps Consulting": "☁️",
  "Software Architecture": "🏗️",
  "API Development and Integration": "🔌",
  "AI and Data Solutions": "🤖",
  "Application Modernization": "🔄",
  "Technical Consulting and Code Audits": "🔍",
};

function AuthFields({ mode, fields, set }) {
  const signup = mode === "signup";
  const showEmail = signup || mode === "forgot";
  return (
    <>
      {(mode === "login" || signup) && <div className="mb-3">
        <label className="form-label" htmlFor="uid">User ID</label>
        <input id="uid" className="form-control" value={fields.userId} onChange={set("userId")} autoComplete="username" minLength={4} maxLength={30} pattern="[A-Za-z0-9_]{4,30}" title="Use 4-30 letters, numbers or underscores" required />
      </div>}
      {signup && <div className="mb-3">
        <label className="form-label" htmlFor="dn">Full Name</label>
        <input id="dn" className="form-control" value={fields.displayName} onChange={set("displayName")} required />
      </div>}
      {showEmail && <div className="mb-3">
        <label className="form-label" htmlFor="em">Email Address</label>
        <input id="em" type="email" className="form-control" value={fields.email} onChange={set("email")} autoComplete="email" required={mode === "forgot"} />
      </div>}
      {(mode === "login" || signup || mode === "reset") && <div className="mb-3">
        <label className="form-label" htmlFor="pw">{mode === "reset" ? "New password" : "Password"}</label>
        <input id="pw" type="password" className="form-control" value={fields.password} onChange={set("password")}
               autoComplete={signup || mode === "reset" ? "new-password" : "current-password"} minLength={signup || mode === "reset" ? 8 : undefined} required />
        {(signup || mode === "reset") && <div className="form-text">At least 8 characters.</div>}
      </div>}
      {mode === "reset" && <div className="mb-3">
        <label className="form-label" htmlFor="confirm-pw">Confirm new password</label>
        <input id="confirm-pw" type="password" className="form-control" value={fields.confirmPassword} onChange={set("confirmPassword")} autoComplete="new-password" minLength={8} required />
      </div>}
      {signup && <div className="mb-3">
        <label className="form-label" htmlFor="role">Account Type</label>
        <select id="role" className="form-select" value={fields.role} onChange={set("role")} required>
          <option value="USER">Student / Client</option>
          <option value="INSTRUCTOR">Instructor</option>
        </select>
      </div>}
    </>
  );
}

export default function Auth({ mode = "login", settings, onAuth }) {
  const [m, setMode] = useState(mode);
  const [f, setF] = useState({ userId: "", email: "", displayName: "", password: "", confirmPassword: "", role: "USER" });
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const resetToken = new URLSearchParams(window.location.hash.slice(1)).get("token") || "";

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setNotice("");
    setBusy(true);
    try {
      if (m === "forgot") {
        await authApi.forgotPassword({ email: f.email });
        setNotice("If an active account matches that email, reset instructions will be sent.");
        setMode("sent");
      } else if (m === "reset") {
        if (f.password !== f.confirmPassword) throw new Error("Passwords do not match");
        await authApi.resetPassword({ token: resetToken, newPassword: f.password });
        setNotice("Password reset. You can now sign in.");
        setMode("login");
        window.history.replaceState({}, "", "/");
      } else {
        const user = await authApi[m === "signup" ? "signup" : "login"]({
          userId: f.userId,
          email: f.email,
          password: f.password,
          displayName: f.displayName,
          role: f.role,
        });
        localStorage.setItem("token", user.token);
        onAuth(user);
      }
    } catch (error_) {
      setErr(error_.message || "An error occurred. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const signup = m === "signup";
  const sent = m === "sent";
  const buttonLabel = { login: "Log in", signup: "Create account", forgot: "Send reset link", reset: "Reset password" }[m] || "Continue";
  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-mark"><span className="brand-crest" aria-hidden="true">AV</span></div>
        <h1>{settings?.site_title || "ApexForge"}</h1>
        <p className="auth-tagline">{settings?.tagline || "Professional consulting & online learning"}</p>
        {sent ? <output className="alert alert-info d-block">{notice}</output> : <AuthFields mode={m} fields={f} set={set} />}
        {err && <div className="alert alert-danger py-2" role="alert">{err}</div>}
        {!sent && notice && <output className="alert alert-info d-block">{notice}</output>}
        {!sent && <button type="submit" className="btn btn-main w-100" disabled={busy}>{buttonLabel}</button>}
        {m === "login" && <>
          <button type="button" className="btn btn-link w-100 mt-2" onClick={() => { setErr(""); setMode("forgot"); }}>Forgot password?</button>
          <button type="button" className="btn btn-link w-100 mt-1" onClick={() => { setErr(""); setMode("signup"); }}>Create a new account</button>
        </>}
        {(signup || m === "forgot" || sent || m === "reset") && <button type="button" className="btn btn-link w-100 mt-2" onClick={() => { setErr(""); setNotice(""); setMode("login"); }}>Back to sign in</button>}
      </form>
    </div>
  );
}
