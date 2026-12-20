/* ============================================================
   ApexForge Consulting & Academy - Contact Page
   ============================================================ */

import { useEffect, useState } from "react";
import { contentApi, consultingApi } from "../api";

export default function Contact() {
  const [settings, setSettings] = useState({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "",
    serviceInterest: "", budgetRange: "", timeline: "",
    projectDetails: "", privacyConsent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', message: string }

  useEffect(() => {
    contentApi.getSettings()
      .then((data) => setSettings(data || {}))
      .catch(() => {});
  }, []);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggleConsent = () => setForm({ ...form, privacyConsent: !form.privacyConsent });

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      const res = await consultingApi.submitInquiry(form);
      setStatus({ type: "success", message: res.message || "Thank you for your inquiry!" });
      setForm({ name: "", email: "", phone: "", company: "", serviceInterest: "", budgetRange: "", timeline: "", projectDetails: "", privacyConsent: false });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Submission failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">Contact</span>
        </nav>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card-plain p-4 mb-4">
              <h2 className="section-title mb-3">Send Us a Message</h2>
              <p className="text-muted mb-4">Have a project in mind? Tell us about it and we will respond promptly.</p>
              {status && <div className={`alert alert-${status.type === "success" ? "success" : "danger"} mb-3`} role="alert">{status.message}</div>}
              <form onSubmit={submit} id="contact-form">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="name">Full Name <span className="text-danger">*</span></label>
                    <input id="name" className="form-control" value={form.name} onChange={update("name")} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="email">Email Address <span className="text-danger">*</span></label>
                    <input id="email" type="email" className="form-control" value={form.email} onChange={update("email")} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="phone">Phone (optional)</label>
                    <input id="phone" type="tel" className="form-control" value={form.phone} onChange={update("phone")} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="company">Company Name</label>
                    <input id="company" className="form-control" value={form.company} onChange={update("company")} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="serviceInterest">Service Interest</label>
                    <select id="serviceInterest" className="form-select" value={form.serviceInterest} onChange={update("serviceInterest")}>
                      <option value="">Select a service</option>
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                      <option value="Java and Spring Boot Development">Java and Spring Boot Development</option>
                      <option value="Cloud and DevOps Consulting">Cloud and DevOps Consulting</option>
                      <option value="Software Architecture">Software Architecture</option>
                      <option value="AI and Data Solutions">AI and Data Solutions</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="budgetRange">Budget Range</label>
                    <select id="budgetRange" className="form-select" value={form.budgetRange} onChange={update("budgetRange")}>
                      <option value="">Select range</option>
                      <option value="Under $5,000">Under $5,000</option>
                      <option value="$5,000 - $25,000">$5,000 - $25,000</option>
                      <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                      <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                      <option value="Over $100,000">Over $100,000</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="timeline">Project Timeline</label>
                    <select id="timeline" className="form-select" value={form.timeline} onChange={update("timeline")}>
                      <option value="">Select timeline</option>
                      <option value="Within 1 month">Within 1 month</option>
                      <option value="1-3 months">1-3 months</option>
                      <option value="3-6 months">3-6 months</option>
                      <option value="6+ months">6+ months</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="projectDetails">Project Description <span className="text-danger">*</span></label>
                    <textarea id="projectDetails" className="form-control" rows="5" value={form.projectDetails} onChange={update("projectDetails")} required placeholder="Describe your project goals, requirements, and any specific needs..."></textarea>
                  </div>
                  <div className="col-12 mb-3">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" value="" id="privacyConsent" checked={form.privacyConsent} onChange={toggleConsent} required />
                      <label className="form-check-label" htmlFor="privacyConsent">
                        I consent to ApexForge processing my data for the purpose of responding to this inquiry.
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-main w-100" disabled={submitting}>{submitting ? "Submitting..." : "Send Message"}</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card-plain p-4 sticky-top" style={{ top: "100px" }}>
              <h4 className="h5 mb-3">Contact Information</h4>
              <p className="text-muted small mb-3">{settings.email || "hello@apexforge.academy"}</p>
              <p className="text-muted small mb-3">{settings.phone || "+1 (555) 000-0000"}</p>
              <p className="text-muted small mb-4">{settings.address || "Software Consulting & Academy"}</p>
              <h4 className="h5 mb-3">Book a Discovery Call</h4>
              <p className="text-muted small mb-3">Schedule a free 30-minute discovery consultation.</p>
              <button className="btn btn-main w-100 mb-3">Book Consultation</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
