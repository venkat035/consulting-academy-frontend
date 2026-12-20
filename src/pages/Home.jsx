/* ============================================================
   ApexForge Consulting & Academy - Home Page
   ============================================================ */

import { useEffect, useState } from "react";
import { contentApi, consultingApi } from "../api";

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

const PROCESS_STEPS = [
  { title: "Discovery", description: "We understand your business goals, challenges, and technical requirements." },
  { title: "Design", description: "We architect scalable, secure solutions tailored to your needs." },
  { title: "Develop", description: "Our engineers build production-ready software with modern practices." },
  { title: "Deploy", description: "We deliver to the cloud and support your team through launch." },
];

const FAQS = [
  { q: "What industries do you serve?", a: "We work with fintech, healthtech, e-commerce, SaaS, and enterprise clients across sectors." },
  { q: "Do you offer fixed-scope engagements?", a: "Yes. We offer fixed-scope, dedicated team, and advisory retention models." },
  { q: "Can you modernize legacy applications?", a: "Absolutely. Application modernization is one of our core service areas." },
  { q: "How do I start a project?", a: "Submit an inquiry or book a discovery consultation through our contact page." },
];

export default function Home() {
  const [settings, setSettings] = useState({});
  const [services, setServices] = useState([]);
  const [caseStudies, setCaseStudies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blog, setBlog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [s, svc, cs, t, b] = await Promise.all([
          contentApi.getSettings().catch(() => ({})),
          contentApi.getServices().catch(() => []),
          contentApi.getCaseStudies().catch(() => []),
          contentApi.getTestimonials().catch(() => []),
          contentApi.getBlog().catch(() => []),
        ]);
        setSettings(s && typeof s === "object" && !Array.isArray(s) ? s : {});
        setServices(Array.isArray(svc) ? svc : []);
        setCaseStudies(Array.isArray(cs) ? cs : []);
        setTestimonials(Array.isArray(t) ? t : []);
        setBlog(Array.isArray(b) ? b : []);
      } catch (err) {
        setError("Failed to load some content.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading</div>
      </div>
    );
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow">APEXFORGE CONSULTING & ACADEMY</span>
            <h1>Engineering Software. Accelerating Business.</h1>
            <p className="hero-desc">
              We help businesses design, develop, modernize, and scale secure software solutions through expert engineering, cloud technologies, and strategic consulting.
            </p>
            <div className="hero-actions">
              <button className="btn btn-main" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>Start Your Project</button>
              <button className="btn btn-outline-primary" onClick={() => { document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }}>Explore Our Services</button>
            </div>
          </div>
          {settings.logo_url && <img src={settings.logo_url} alt="Brand" className="hero-logo" style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover" }} />}
        </div>
      </section>

      <section id="about" className="py-4">
        <div className="container">
          <h2 className="section-title">About ApexForge</h2>
          <p className="lead text-muted text-center max-w-lg mx-auto">{settings.tagline || "Professional software consulting and online learning platform."}</p>
          <div className="row g-4 mt-4">
            <div className="col-md-4">
              <div className="card-plain p-4 text-center">
                <span className="feature-icon">🎯</span>
                <h4 className="h5 mt-3">Client-First</h4>
                <p className="text-muted small">Every solution is built around your business objectives.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-plain p-4 text-center">
                <span className="feature-icon">🔒</span>
                <h4 className="h5 mt-3">Secure by Design</h4>
                <p className="text-muted small">Security and compliance are built in from day one.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-plain p-4 text-center">
                <span className="feature-icon">🚀</span>
                <h4 className="h5 mt-3">Scalable Architecture</h4>
                <p className="text-muted small">Systems that grow with your business.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-4" style={{ background: "#fbfbfd" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="section-title">Consulting Services</h2>
              <p className="text-muted">Enterprise-grade software consulting tailored to your needs.</p>
            </div>
            {services.length > 0 && <button className="btn btn-link">View All Services →</button>}
          </div>
          <div className="row g-3">
            {services.slice(0, 6).map((svc) => (
              <div key={svc.slug} className="col-md-4 col-lg-3">
                <div className="card-plain p-4 h-100 d-flex flex-column">
                  <span className="service-icon">{ICONS[svc.title] || "💼"}</span>
                  <h4 className="h5 mb-2">{svc.title}</h4>
                  <p className="text-muted small mb-3">{svc.description ? svc.description.substring(0, 120) + "..." : ""}</p>
                  {svc.technologies && svc.technologies.length > 0 && (
                    <div className="mt-auto">
                      {svc.technologies.slice(0, 4).map((tech, i) => (
                        <span key={i} className="badge bg-primary me-1">{tech}</span>
                      ))}
                    </div>
                  )}
                  <button className="btn btn-outline-secondary w-100 mt-3" onClick={() => { /* navigate to service detail */ }}>Learn More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <p className="text-muted text-center mb-4">A proven approach to delivering software that works.</p>
          <div className="row g-4">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="col-md-3 col-lg-2 text-center">
                <div className="step-number">{i + 1}</div>
                <h4 className="h5 mt-2">{step.title}</h4>
                <p className="text-muted small">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="py-4" style={{ background: "#fbfbfd" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="section-title">Featured Case Studies</h2>
              <p className="text-muted">Real-world solutions for complex challenges.</p>
            </div>
            {caseStudies.length > 0 && <button className="btn btn-link">View All →</button>}
          </div>
          <div className="row g-3">
            {caseStudies.slice(0, 3).map((cs) => (
              <div key={cs.slug} className="col-md-4">
                <div className="card-plain p-4 h-100">
                  <h4 className="h5 mb-2">{cs.title}</h4>
                  <p className="text-muted small mb-3">{cs.industry ? cs.industry + " • " : ""}Case Study</p>
                  <p className="text-muted small">{cs.challenge ? cs.challenge.substring(0, 100) + "..." : ""}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-4">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="row g-3">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="col-md-4">
                <div className="card-plain p-4 h-100">
                  <div className="d-flex align-items-center mb-3">
                    {t.avatarUrl ? <img src={t.avatarUrl} alt="" style={{ width: 40, height: 40, borderRadius: "50%" }} className="me-2" /> : <span className="badge bg-primary me-2">{t.name.charAt(0)}</span>}
                    <div>
                      <div className="fw-bold small">{t.name}</div>
                      <div className="text-muted smaller">{t.role || ""} {t.company ? "· " + t.company : ""}</div>
                    </div>
                  </div>
                  <p className="text-muted fst-italic mb-2">"{t.content}"</p>
                  <div>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={`text-warning ${star <= (t.rating || 5) ? "filled" : ""}`} aria-hidden="true">★</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="py-4" style={{ background: "#fbfbfd" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="section-title">Insights & Articles</h2>
              <p className="text-muted">Technical articles and industry perspectives.</p>
            </div>
            {blog.length > 0 && <button className="btn btn-link">View All →</button>}
          </div>
          <div className="row g-3">
            {blog.slice(0, 3).map((article) => (
              <div key={article.slug} className="col-md-4">
                <div className="card-plain p-4 h-100 d-flex flex-column">
                  {article.coverImageUrl && <img src={article.coverImageUrl} alt="" style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: "8px" }} className="mb-3" />}
                  <h4 className="h5 mb-2">{article.title}</h4>
                  <p className="text-muted small mb-2">{article.excerpt ? article.excerpt.substring(0, 100) + "..." : ""}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-start">
                    <div className="text-muted small">
                      {article.authorName} · {article.readTimeMinutes} min read
                    </div>
                    <button className="btn btn-outline-primary btn-sm">Read Article</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-4">
        <div className="container">
          <div className="card-plain p-5 text-center">
            <h2 className="section-title mb-3">Ready to Start Your Project?</h2>
            <p className="text-muted mb-4">Submit an inquiry or book a discovery consultation today.</p>
            <button className="btn btn-main me-2" onClick={() => { document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); }}>Submit Inquiry</button>
            <button className="btn btn-outline-primary" onClick={() => { document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }); }}>Book Consultation</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <div>
              <BrandWithSettings settings={settings} />
              <p className="text-muted small mt-2">{settings.thank_you_text || "Thank you for being part of our community."}</p>
            </div>
            <div className="text-center text-md-end mt-3 mt-md-0">
              <p className="text-muted small">© 2026 {settings.site_title || "ApexForge"}. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function BrandWithSettings({ settings }) {
  return (
    <a href="/" className="brand" style={{ textDecoration: "none" }}>
      {settings.logo_url ? <img src={settings.logo_url} alt="" style={{ width: 32, height: 32, borderRadius: "6px" }} /> : <span className="brand-crest" style={{ width: 32, height: 32, fontSize: "1rem" }} aria-hidden="true">AV</span>}
      <span style={{ fontSize: "1.1rem" }}>{settings.site_title || "ApexForge"}</span>
    </a>
  );
}
