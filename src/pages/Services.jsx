/* ============================================================
   ApexForge Consulting & Academy - Services Page
   ============================================================ */

import { useEffect, useState } from "react";
import { contentApi } from "../api";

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

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    contentApi.getServices()
      .then((data) => { setServices(data || []); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading services</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-10 text-center">
        <div className="alert alert-danger">{error}</div>
        <button className="btn btn-main mt-3" onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <>
      <section className="py-4">
        <div className="container">
          <nav className="breadcrumb mb-4">
            <a href="/" className="text-muted text-decoration-none">Home</a>
            <span className="text-muted mx-2">/</span>
            <span className="fw-bold">Services</span>
          </nav>
          <h1 className="mb-3">Consulting Services</h1>
          <p className="lead text-muted mb-5">Enterprise-grade software consulting tailored to your business objectives.</p>
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          <div className="row g-4">
            {services.length > 0 ? services.map((svc) => (
              <div key={svc.slug} className="col-lg-6 col-xl-4">
                <div className="card-plain p-4 h-100 service-card">
                  <div className="d-flex align-items-start mb-3">
                    <span className="service-icon me-3">{ICONS[svc.title] || "💼"}</span>
                    <div>
                      <h3 className="h4 mb-1">{svc.title}</h3>
                      <div className="text-muted small">{svc.engagementOptions && svc.engagementOptions.length > 0 ? svc.engagementOptions.join(" · ") : "Flexible engagement"}</div>
                    </div>
                  </div>
                  <p className="text-muted mb-3">{svc.description || "No description available."}</p>
                  {svc.benefits && svc.benefits.length > 0 && (
                    <>
                      <h6 className="h6 text-muted mb-2">Key Benefits</h6>
                      <ul className="list-unstyled small text-muted mb-3">
                        {Array.isArray(svc.benefits) ? svc.benefits.slice(0, 4).map((b, i) => (
                          <li key={i} className="mb-1">✓ {b}</li>
                        )) : []}
                      </ul>
                    </>
                  )}
                  {svc.technologies && svc.technologies.length > 0 && (
                    <div className="mb-3">
                      <h6 className="h6 text-muted mb-2">Technologies</h6>
                      <div className="d-flex flex-wrap gap-1">
                        {svc.technologies.map((tech, i) => (
                          <span key={i} className="badge bg-primary">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="d-grid">
                    <button className="btn btn-main w-100" onClick={() => { /* navigate to detail */ }}>View Service Details</button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="col-12">
                <div className="card-plain p-4 text-center">
                  <p className="text-muted">No services available at the moment.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
