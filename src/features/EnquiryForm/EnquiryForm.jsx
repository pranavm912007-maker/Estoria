
import { useState } from "react";
import {
  X,
  ArrowUpRight,
  Send,
  User,
  Mail,
  Phone,
  Home,
  MessageSquare,
} from "lucide-react";

import "./EnquiryForm.css";

export default function EnquiryForm({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `ESTORIA Property Enquiry - ${form.property || "General Enquiry"}`;

    const body = `
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Property: ${form.property || "General Enquiry"}

Message:
${form.message}
    `;

    const mailtoLink = `mailto:hello@estoria.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <div className="enquiry-overlay" onClick={onClose}>
      <div
        className="enquiry-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="enquiry-close"
          onClick={onClose}
          aria-label="Close enquiry form"
        >
          <X size={21} />
        </button>

        <div className="enquiry-heading">
          <span>ESTORIA / PRIVATE ENQUIRY</span>
          <h2>
            Let's start a
            <br />
            <span>conversation.</span>
          </h2>
          <p>
            Tell us what you're looking for. Our team would
            be delighted to help you discover your next home.
          </p>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="enquiry-field">
            <label>
              <User size={14} /> FULL NAME
            </label>
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="enquiry-field">
            <label>
              <Mail size={14} /> EMAIL ADDRESS
            </label>
            <input
              type="email"
              name="email"
              placeholder="Your email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="enquiry-field">
            <label>
              <Phone size={14} /> PHONE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Your phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="enquiry-field">
            <label>
              <Home size={14} /> PROPERTY OF INTEREST
            </label>
            <select
              name="property"
              value={form.property}
              onChange={handleChange}
            >
              <option value="">General enquiry</option>
              <option value="The Glass Pavilion">The Glass Pavilion</option>
              <option value="Azure Heights">Azure Heights</option>
              <option value="The Urban Residence">The Urban Residence</option>
              <option value="Skyline Penthouse">Skyline Penthouse</option>
              <option value="The Countryside Estate">The Countryside Estate</option>
            </select>
          </div>

          <div className="enquiry-field enquiry-message-field">
            <label>
              <MessageSquare size={14} /> YOUR MESSAGE
            </label>
            <textarea
              name="message"
              placeholder="Tell us how we can help..."
              value={form.message}
              onChange={handleChange}
              rows={4}
              required
            />
          </div>

          <button type="submit" className="enquiry-submit">
            SEND ENQUIRY
            <Send size={17} />
          </button>
        </form>

        <div className="enquiry-footer">
          <span>YOUR NEXT CHAPTER STARTS HERE.</span>
          <span>ESTORIA<span>.</span></span>
        </div>
      </div>
    </div>
  );
}
