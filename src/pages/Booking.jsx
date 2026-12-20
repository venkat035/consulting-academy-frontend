/* ============================================================
   ApexForge Consulting & Academy - Consultation Booking Page
   ============================================================ */

import { useEffect, useState } from "react";
import { consultingApi } from "../api";

export default function Booking() {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", slotId: "", notes: "" });
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    consultingApi.getConsultationSlots()
      .then((data) => { setSlots(data || []); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  const availableSlots = slots.filter((s) => s.isAvailable);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await consultingApi.bookConsultation({
        name: form.name,
        email: form.email,
        slotId: form.slotId ? parseInt(form.slotId, 10) : null,
        notes: form.notes,
      });
      setBooking(res);
    } catch (err) {
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-10 text-center">
        <div className="spinner" role="status" aria-label="Loading">Loading consultation slots</div>
      </div>
    );
  }

  if (booking) {
    return (
      <section className="py-4">
        <div className="container">
          <div className="card-plain p-5 text-center">
            <div className="badge bg-success mb-3">Booking Confirmed</div>
            <h2 className="section-title">Thank You, {booking.name ? booking.name : form.name}!</h2>
            <p className="text-muted mb-4">Your consultation has been booked for <strong>{new Date(booking.slotTime || form.slotTime).toLocaleString()}</strong>.</p>
            <p className="text-muted">{booking.message}</p>
            <button className="btn btn-main" onClick={() => window.location.reload()}>Book Another</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-4">
      <div className="container">
        <nav className="breadcrumb mb-4">
          <a href="/" className="text-muted text-decoration-none">Home</a>
          <span className="text-muted mx-2">/</span>
          <span className="fw-bold">Book Consultation</span>
        </nav>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card-plain p-4 mb-4">
              <h2 className="section-title mb-3">Schedule a Discovery Call</h2>
              <p className="text-muted mb-4">Choose an available time slot below. All times are shown in your local timezone.</p>
              {error && <div className="alert alert-danger mb-3">{error}</div>}
              {availableSlots.length === 0 && <div className="alert alert-warning mb-3">No consultation slots are currently available. Please check back later.</div>}
              <form onSubmit={submit} id="booking-form">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="booking-name">Full Name <span className="text-danger">*</span></label>
                    <input id="booking-name" className="form-control" value={form.name} onChange={update("name")} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="booking-email">Email Address <span className="text-danger">*</span></label>
                    <input id="booking-email" type="email" className="form-control" value={form.email} onChange={update("email")} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="booking-slot">Select Time Slot <span className="text-danger">*</span></label>
                    <select id="booking-slot" className="form-select" value={form.slotId} onChange={update("slotId")} required>
                      <option value="">Select a time slot</option>
                      {availableSlots.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {new Date(slot.slotTime).toLocaleDateString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric" })} at {new Date(slot.slotTime).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="booking-notes">Notes (optional)</label>
                    <textarea id="booking-notes" className="form-control" rows="3" value={form.notes} onChange={update("notes")} placeholder="Any specific topics you would like to discuss..."></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-main w-100" disabled={submitting || availableSlots.length === 0}>
                      {submitting ? "Booking..." : "Book Consultation"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card-plain p-4 sticky-top" style={{ top: "100px" }}>
              <h4 className="h5 mb-3">What to Expect</h4>
              <ul className="list-unstyled small text-muted mb-4">
                <li className="mb-2">• 30-minute video consultation</li>
                <li className="mb-2">• Discussion of your project goals</li>
                <li className="mb-2">• Preliminary recommendations</li>
                <li className="mb-2">• Next steps and pricing overview</li>
              </ul>
              <p className="text-muted small">You will receive a confirmation email with meeting details shortly after booking.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
