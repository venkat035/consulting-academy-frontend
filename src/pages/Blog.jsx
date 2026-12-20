/* ============================================================
   ApexForge Consulting & Academy - Blog Page
   ============================================================ */

import { useEffect, useState } from "react";
import { contentApi } from "../api";

export default function Blog() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    contentApi.getBlog()
      .then((data) => {
        const list = data || [];
        setArticles(list);
        const cats = [...new Set(list.filter((a) => a.category).map((a) => a.category))];
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = selectedCategory ? articles.filter((a) => a.category === selectedCategory) : articles;

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading articles</div>
      </div>
    );
  }

  const articleCards = filtered.map((article) => (
    <div key={article.slug} className="col-lg-4 col-xl-4">
      <div className="card-plain p-4 h-100 d-flex flex-column">
        {article.coverImageUrl && <img src={article.coverImageUrl} alt="" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: "8px" }} className="mb-3" />}
        <span className="badge bg-primary mb-2">{article.category || "General"}</span>
        <h4 className="h5 mb-2">{article.title}</h4>
        <p className="text-muted small mb-3">{article.excerpt ? article.excerpt.substring(0, 140) + "..." : ""}</p>
        <div className="mt-auto d-flex justify-content-between align-items-start">
          <div className="text-muted small">
            {article.authorName} · {article.readTimeMinutes} min read
          </div>
          <button className="btn btn-outline-primary btn-sm">Read Article</button>
        </div>
      </div>
    </div>
  ));

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">Insights</span>
        </nav>
        <h1 className="mb-3">Insights & Articles</h1>
        <p className="lead text-muted mb-4">Technical articles and industry perspectives from our engineers.</p>
        <div className="mb-4">
          <button className="btn btn-outline-secondary btn-sm me-2 mb-2" onClick={() => setSelectedCategory("")}>All Topics</button>
          {categories.map((cat) => (
            <button key={cat} className={`btn btn-outline-secondary btn-sm me-2 mb-2 ${selectedCategory === cat ? "btn-primary text-white" : ""}`} onClick={() => setSelectedCategory(cat)}>{cat}</button>
          ))}
        </div>
        <div className="row g-4">
          {filtered.length > 0 ? articleCards : (
            <div className="col-12">
              <div className="card-plain p-4 text-center">
                <p className="text-muted">No articles found.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
