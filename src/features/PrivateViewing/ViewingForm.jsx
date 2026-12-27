
import { useEffect, useMemo, useRef, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

import "./ViewingForm.css";

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const steps = [
  "PROPERTY",
  "SCHEDULE",
  "YOUR DETAILS",
  "REVIEW",
];

function getToday() {
  const today = new Date();
  const offset = today.getTimezoneOffset();

  return new Date(today.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

export default function ViewingForm({
  properties = [],
  selectedProperty = null,
}) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    propertyId: selectedProperty?.id || "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (selectedProperty) {
      setFormData((previous) => ({
        ...previous,
        propertyId: selectedProperty.id,
      }));
    }
  }, [selectedProperty]);

  const activeProperty = useMemo(
    () =>
      properties.find(
        (property) =>
          String(property.id) === String(formData.propertyId)
      ) || selectedProperty,
    [properties, formData.propertyId, selectedProperty]
  );

  const updateField = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handlePropertyMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 9;
    const rotateX = ((y / rect.height) - 0.5) * -9;

    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);
  };

  const handlePropertyMouseLeave = (event) => {
    const card = event.currentTarget;

    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
  };

  const handleNext = () => {
    setError("");

    if (step === 0 && !formData.propertyId) {
      setError("Please select a property to continue.");
      return;
    }

    if (step === 1) {
      if (!formData.date || !formData.time) {
        setError("Please choose both a date and a time.");
        return;
      }
    }

    if (step === 2 && formRef.current) {
      if (!formRef.current.reportValidity()) {
        return;
      }
    }

    setStep((previous) => Math.min(previous + 1, 3));
  };

  const handleBack = () => {
    setError("");
    setStep((previous) => Math.max(previous - 1, 0));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Demonstration only. No appointment is sent to a server.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="viewing-form viewing-complete">
        <div className="viewing-success-icon">
          <Check size={34} />
        </div>

        <span className="viewing-success-eyebrow">
          ESTORIA / ENQUIRY COMPLETE
        </span>

        <h3>
          Your experience
          <br />
          <span>starts here.</span>
        </h3>

        <p>
          Your viewing details have been recorded in this demonstration.
          Online appointment submission will be connected separately.
        </p>

        <div className="viewing-success-summary">
          <span>YOUR SELECTED PROPERTY</span>
          <strong>{activeProperty?.name || "Selected property"}</strong>

          <span>YOUR PREFERRED DATE</span>
          <strong>{formData.date}</strong>

          <span>YOUR PREFERRED TIME</span>
          <strong>{formData.time}</strong>
        </div>

        <button
          type="button"
          className="viewing-submit"
          onClick={() => {
            setSubmitted(false);
            setStep(0);
            setFormData({
              propertyId: selectedProperty?.id || "",
              date: "",
              time: "",
              name: "",
              phone: "",
              email: "",
              message: "",
            });
          }}
        >
          PLAN ANOTHER VISIT
          <ArrowUpRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className="viewing-form viewing-interactive-form"
      onSubmit={handleSubmit}
    >
      <div className="viewing-form-heading">
        <span>ESTORIA / PRIVATE EXPERIENCES</span>

        <h3>
          Plan your
          <br />
          <span>private visit.</span>
        </h3>

        <p>
          A few thoughtful choices are all it takes to arrange
          your personal property experience.
        </p>
      </div>

      <div className="viewing-progress">
        <div className="viewing-progress-top">
          <span>YOUR JOURNEY</span>
          <span>0{step + 1} / 04</span>
        </div>

        <div className="viewing-progress-track">
          <span
            style={{
              width: `${((step + 1) / 4) * 100}%`,
            }}
          />
        </div>

        <div className="viewing-step-labels">
          {steps.map((label, index) => (
            <span
              key={label}
              className={index <= step ? "active" : ""}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="viewing-step-content" key={step}>
        {step === 0 && (
          <div className="viewing-stage">
            <div className="viewing-stage-heading">
              <span>01 / THE DESTINATION</span>
              <h4>Where would you like to visit?</h4>
              <p>Select a property to begin your experience.</p>
            </div>

            <div className="viewing-property-grid">
              {properties.map((property) => {
                const active =
                  String(formData.propertyId) === String(property.id);

                return (
                  <button
                    type="button"
                    key={property.id}
                    className={`viewing-property-option ${
                      active ? "active" : ""
                    }`}
                    onMouseMove={handlePropertyMouseMove}
                    onMouseLeave={handlePropertyMouseLeave}
                    onClick={() =>
                      updateField("propertyId", property.id)
                    }
                    aria-pressed={active}
                  >
                    <div className="viewing-property-image">
                      <img
                        src={property.image}
                        alt={property.name}
                      />

                      <span className="viewing-property-check">
                        {active ? <Check size={16} /> : null}
                      </span>

                      <span className="viewing-property-number">
                        {property.id}
                      </span>
                    </div>

                    <div className="viewing-property-info">
                      <strong>{property.name}</strong>

                      <span>
                        <MapPin size={12} />
                        {property.location}
                      </span>

                      <span className="viewing-property-price">
                        {property.price}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="viewing-selection-hint">
              <Sparkles size={15} />
              Choose the property you'd love to experience.
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="viewing-stage">
            <div className="viewing-stage-heading">
              <span>02 / THE MOMENT</span>
              <h4>When should we expect you?</h4>
              <p>Choose a preferred date and time for your visit.</p>
            </div>

            <div className="viewing-selected-mini">
              {activeProperty?.image && (
                <img
                  src={activeProperty.image}
                  alt={activeProperty.name}
                />
              )}

              <div>
                <span>YOUR PROPERTY</span>
                <strong>{activeProperty?.name}</strong>
              </div>

              <Check size={17} />
            </div>

            <div className="viewing-field viewing-date-field">
              <label htmlFor="viewing-date">
                <CalendarDays size={15} />
                CHOOSE YOUR DATE
              </label>

              <input
                id="viewing-date"
                type="date"
                name="date"
                value={formData.date}
                min={getToday()}
                onChange={(event) =>
                  updateField("date", event.target.value)
                }
                required
              />
            </div>

            <div className="viewing-field viewing-time-field">
              <label>
                <Clock3 size={15} />
                SELECT A TIME
              </label>

              <div className="viewing-time-grid">
                {timeSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={
                      formData.time === time ? "active" : ""
                    }
                    onClick={() => updateField("time", time)}
                    aria-pressed={formData.time === time}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="viewing-stage">
            <div className="viewing-stage-heading">
              <span>03 / GETTING TO KNOW YOU</span>
              <h4>Let's make it personal.</h4>
              <p>Tell us how we can reach you about your visit.</p>
            </div>

            <div className="viewing-field">
              <label htmlFor="viewing-name">
                <User size={15} /> FULL NAME
              </label>

              <input
                id="viewing-name"
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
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
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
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
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="viewing-field">
              <label htmlFor="viewing-message">
                ADDITIONAL MESSAGE (OPTIONAL)
              </label>

              <textarea
                id="viewing-message"
                name="message"
                placeholder="Tell us about your preferences..."
                value={formData.message}
                onChange={(event) =>
                  updateField("message", event.target.value)
                }
                rows={3}
              />
            </div>

            <div className="viewing-privacy-note">
              <ShieldCheck size={17} />
              Your details are treated with care and privacy.
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="viewing-stage">
            <div className="viewing-stage-heading">
              <span>04 / YOUR PRIVATE EXPERIENCE</span>
              <h4>Everything in place.</h4>
              <p>Review your preferences before completing the enquiry.</p>
            </div>

            <div className="viewing-review-card">
              {activeProperty?.image && (
                <img
                  className="viewing-review-image"
                  src={activeProperty.image}
                  alt={activeProperty.name}
                />
              )}

              <div className="viewing-review-property">
                <span>SELECTED PROPERTY</span>
                <strong>{activeProperty?.name}</strong>
                <p>{activeProperty?.location}</p>
              </div>

              <div className="viewing-review-details">
                <div>
                  <CalendarDays size={17} />
                  <span>
                    <small>PREFERRED DATE</small>
                    <strong>{formData.date}</strong>
                  </span>
                </div>

                <div>
                  <Clock3 size={17} />
                  <span>
                    <small>PREFERRED TIME</small>
                    <strong>{formData.time}</strong>
                  </span>
                </div>
              </div>

              <div className="viewing-review-details">
                <div>
                  <User size={17} />
                  <span>
                    <small>YOUR NAME</small>
                    <strong>{formData.name}</strong>
                  </span>
                </div>

                <div>
                  <Phone size={17} />
                  <span>
                    <small>PHONE NUMBER</small>
                    <strong>{formData.phone}</strong>
                  </span>
                </div>
              </div>

              <div className="viewing-review-email">
                <Mail size={16} />
                {formData.email}
              </div>

              {formData.message && (
                <div className="viewing-review-message">
                  <span>YOUR MESSAGE</span>
                  <p>{formData.message}</p>
                </div>
              )}
            </div>

            <div className="viewing-privacy-note">
              <ShieldCheck size={17} />
              This is a viewing request preview, not a confirmed booking.
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="viewing-form-error" role="alert">
          {error}
        </p>
      )}

      <div className="viewing-navigation">
        {step > 0 ? (
          <button
            type="button"
            className="viewing-back-button"
            onClick={handleBack}
          >
            <ArrowLeft size={17} />
            BACK
          </button>
        ) : (
          <span className="viewing-navigation-note">
            A PERSONAL EXPERIENCE
          </span>
        )}

        {step < 3 ? (
          <button
            type="button"
            className="viewing-next-button"
            onClick={handleNext}
          >
            CONTINUE
            <ArrowRight size={18} />
          </button>
        ) : (
          <button
            type="submit"
            className="viewing-next-button viewing-final-submit"
          >
            COMPLETE ENQUIRY
            <ArrowUpRight size={18} />
          </button>
        )}
      </div>

      <p className="viewing-form-note">
        Your information will only be used for your viewing enquiry.
      </p>
    </form>
  );
}
