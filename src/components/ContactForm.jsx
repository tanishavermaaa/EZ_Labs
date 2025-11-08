import React, { useState } from "react";

const API_URL = "https://vernanbackend.ezlab.in/api/contact-us/";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else {
      // simple email regex
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(form.email)) errs.email = "Enter a valid email";
    }
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    setLoading(true);
    setSuccessMsg("");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        // try to parse error if any
        const text = await res.text();
        throw new Error(`Server error: ${res.status} ${text}`);
      }

      const data = await res.json();
      console.log("response:", data);
      setSuccessMsg("Form Submitted");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("submit error", err);
      setErrors({ submit: "Unable to send message. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>
      </div>

      <label>
        Phone
        <input name="phone" value={form.phone} onChange={handleChange} />
        {errors.phone && <small className="error">{errors.phone}</small>}
      </label>

      <label>
        Message
        <textarea name="message" value={form.message} onChange={handleChange} rows="5" />
        {errors.message && <small className="error">{errors.message}</small>}
      </label>

      <div className="form-actions">
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Sending..." : "Submit"}
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", message: "" });
            setErrors({});
            setSuccessMsg("");
          }}
        >
          Reset
        </button>
      </div>

      {errors.submit && <div className="error submit-error">{errors.submit}</div>}
      {successMsg && <div className="success">{successMsg}</div>}
    </form>
  );
}
