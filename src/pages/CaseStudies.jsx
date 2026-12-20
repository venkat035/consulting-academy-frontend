/* ============================================================
   ApexForge Consulting & Academy - Case Studies Page
   ============================================================ */

import { useEffect, useState } from "react";
import { contentApi } from "../api";

export default function CaseStudies() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    contentApi.getCaseStudies()
      .then((data) => {
        const list = data || [];
        setCaseStudies(list);
        const inds = [...new Set(list.filter((c) => c.industry).map((c) => c.industry))];
        setIndustries(inds);
        setLoading(false);
      })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = selectedIndustry ? caseStudies.filter((c) => c.industry === selectedIndustry) : caseStudies;

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading case studies</div>
      </div>
    );
  }

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">Case Studies</span>
        </nav>
        <h1 className="mb-3">Case Studies</h1>
        <p className="lead text-muted mb-4">Real-world solutions for complex business challenges.</p>
        <div className="mb-4">
          <button className="btn btn-outline-secondary btn-sm me-2 mb-2" onClick={() => setSelectedIndustry("")}>All Industries</button>
          {industries.map((ind) => (
            <button key={ind} className={`btn btn-outline-secondary btn-sm me-2 mb-2 ${selectedIndustry === ind ? "btn-primary text-white" : ""}`} onClick={() => setSelectedIndustry(ind)}>{ind}</button>
          ))}
        </div>
        <div className="row g-4">
          {filtered.length > 0 ? filtered.map((cs) => (
            <div key={cs.slug} className="col-lg-4 col-xl-4">
              <div className="card-plain p-4 h-100 d-flex flex-column">
                <div className="position-relative mb-3">
                  {cs.featuredImageUrl ? (
                    <img src={cs.featuredImageUrl} alt="" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: "8px" }} />
                  ) : (
                    <div className="bg-light border rounded" style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span className="text-muted">Case Image</span>
                    </div>
                  )}
                </div>
                <span className="badge bg-primary mb-2">{cs.industry || "General"}</span>
                <h4 className="h5 mb-2">{cs.title}</h4>
                {cs.clientName && <p className="text-muted small mb-2">Client: {cs.clientName}</p>}
                <p className="text-muted small mb-3">{cs.challenge ? cs.challenge.substring(0, 120) + "..." : ""}</p>
                <button className="btn btn-outline-primary w-100" onClick={() => { /* navigate to detail */ }}>Read Case Study</button>
              </div>
            </div>
          )) : (
            <div className="col-12">
              <div className="card-plain p-4 text-center">
                <p className="text-muted">No case studies found.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
