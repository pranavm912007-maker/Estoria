
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Clock3, Mail, Phone, User } from "lucide-react";
import "./ViewingForm.css";

export default function ViewingForm({
  properties = [],
  selectedProperty = null,
}) {
  const [formData, setFormData] = useState({
    propertyId: selectedProperty?.id || "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((previous) => ({
      ...previous,
      propertyId: selectedProperty?.id || previous.propertyId,
    }));
  }, [selectedProperty]);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend demonstration only. No request is sent to a server yet.
    setSubmitted(true);
  };

  return (
    <form className="viewing-form" onSubmit={handleSubmit}>
      <div className="viewing-form-heading">
        <span>YOUR PRIVATE EXPERIENCE</span>
        <h3>Plan your visit.</h3>
        <p>
          Share a few details and choose a convenient time to explore
          your selected property.
        </p>
      </div>

      <div className="viewing-field">
        <label htmlFor="viewing-property">SELECT PROPERTY</label>
        <select
          id="viewing-property"
          name="propertyId"
          value={formData.propertyId}
          onChange={handleChange}
          required
        >
          <option value="">Choose a property</option>
          {properties.map((property) => (
            <option key={property.id} value={property.id}>
              {property.name}
            </option>
          ))}
        </select>
      </div>

      <div className="viewing-form-row">
        <div className="viewing-field">
          <label htmlFor="viewing-date">
            <CalendarDays size={15} /> PREFERRED DATE
          </label>
          <input
            id="viewing-date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString("en-CA")}
            required
          />
        </div>

        <div className="viewing-field">
          <label htmlFor="viewing-time">
            <Clock3 size={15} /> PREFERRED TIME
          </label>
          <select
            id="viewing-time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          >
            <option value="">Choose a time</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="11:00 AM">11:00 AM</option>
            <option value="12:00 PM">12:00 PM</option>
            <option value="02:00 PM">02:00 PM</option>
            <option value="03:00 PM">03:00 PM</option>
            <option value="04:00 PM">04:00 PM</option>
            <option value="05:00 PM">05:00 PM</option>
          </select>
        </div>
      </div>

      <div className="viewing-field">
        <label htmlFor="viewing-name">
          <User size={15} /> FULL NAME
        </label>
        <input
          id="viewing-name"
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
      </div>

      <div className="viewing-form-row">
        <div className="viewing-field">
          <label htmlFor="viewing-phone">
            <Phone size={15} /> PHONE NUMBER
          </label>
          <input
            id="viewing-phone"
            type="tel"
            name="phone"
            placeholder="+91"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            required
          />
        </div>

        <div className="viewing-field">
          <label htmlFor="viewing-email">
            <Mail size={15} /> EMAIL ADDRESS
          </label>
          <input
            id="viewing-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="viewing-field">
        <label htmlFor="viewing-message">ADDITIONAL MESSAGE (OPTIONAL)</label>
        <textarea
          id="viewing-message"
          name="message"
          placeholder="Anything you'd like us to know?"
          value={formData.message}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <button className="viewing-submit" type="submit">
        REQUEST PRIVATE VIEWING
        <ArrowUpRight size={18} />
      </button>

      {submitted && (
        <p className="viewing-form-success" role="status">
          Your details have been entered successfully. Online submission
          will be connected in a later step.
        </p>
      )}

      <p className="viewing-form-note">
        Your information will only be used for your viewing enquiry.
      </p>
    </form>
  );
}
