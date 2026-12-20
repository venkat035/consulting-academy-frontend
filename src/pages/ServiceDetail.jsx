/* ============================================================
   ApexForge Consulting & Academy - Service Detail Page
   ============================================================ */

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    contentApi.getService(slug)
      .then((data) => { setService(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading service</div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="container py-10 text-center">
        <div className="alert alert-danger">{error || "Service not found."}</div>
        <button className="btn btn-main mt-3" onClick={() => navigate("/services")}>Back to Services</button>
      </div>
    );
  }

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <a href="/services" className="text-muted text-decoration-none">Services</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">{service.title}</span>
        </nav>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card-plain p-4 mb-4">
              <div className="d-flex align-items-center mb-3">
                <span className="service-icon me-3">{ICONS[service.title] || "💼"}</span>
                <h1 className="h2 mb-0">{service.title}</h1>
              </div>
              <p className="lead text-muted">{service.description || "No description available."}</p>
              {service.engagementOptions && service.engagementOptions.length > 0 && (
                <>
                  <h5 className="h5 mt-4 mb-2">Engagement Options</h5>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {service.engagementOptions.map((opt, i) => (
                      <span key={i} className="badge bg-primary">{opt}</span>
                    ))}
                  </div>
                </>
              )}
              {service.technologies && service.technologies.length > 0 && (
                <>
                  <h5 className="h5 mt-4 mb-2">Technologies</h5>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {service.technologies.map((tech, i) => (
                      <span key={i} className="badge bg-primary">{tech}</span>
                    ))}
                  </div>
                </>
              )}
              {service.deliverables && service.deliverables.length > 0 && (
                <>
                  <h5 className="h5 mt-4 mb-2">Typical Deliverables</h5>
                  <ul className="list-unstyled small text-muted mb-3">
                    {service.deliverables.map((d, i) => (
                      <li key={i} className="mb-2">• {d}</li>
                    ))}
                  </ul>
                </>
              )}
              {service.benefits && service.benefits.length > 0 && (
                <>
                  <h5 className="h5 mt-4 mb-2">Business Benefits</h5>
                  <ul className="list-unstyled small text-muted mb-3">
                    {service.benefits.map((b, i) => (
                      <li key={i} className="mb-2">✓ {b}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card-plain p-4 sticky-top" style={{ top: "100px" }}>
              <h4 className="h5 mb-3">Ready to Discuss?</h4>
              <p className="text-muted small mb-3">Book a discovery consultation to explore how this service can help your business.</p>
              <button className="btn btn-main w-100 mb-3" onClick={() => navigate("/booking")}>Book Consultation</button>
              <button className="btn btn-outline-primary w-100" onClick={() => { document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); navigate("/contact"); }}>Submit Inquiry</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
