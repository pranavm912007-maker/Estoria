
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import EnquiryForm from "../features/EnquiryForm/EnquiryForm";

export default function Contact() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <>
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <span className="section-eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2>
            Let's find your
            <br />
            <span>place in the world.</span>
          </h2>

          <p>
            Have a property in mind? Let's make your next
            move an extraordinary one.
          </p>

          <a
            href="#contact"
            className="contact-button"
            onClick={(e) => {
              e.preventDefault();
              setShowEnquiry(true);
            }}
          >
            Start a Conversation
            <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="contact-decoration">
          ESTORIA<span>.</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              ESTORIA<span>.</span>
            </a>

            <p>
              Discover extraordinary spaces.
              Experience a different perspective
              on finding your next home.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#properties">Properties</a>
            <a href="#explore">Virtual Experience</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-column">
            <h4>GET IN TOUCH</h4>

            <a href="mailto:hello@estoria.com">
              <Mail size={15} /> hello@estoria.com
            </a>

            <a href="tel:+919876543210">
              <Phone size={15} /> +91 98765 43210
            </a>

            <span>
              <MapPin size={15} /> Maharashtra, India
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ESTORIA. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED TO DISCOVER MORE.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {showEnquiry && (
        <EnquiryForm onClose={() => setShowEnquiry(false)} />
      )}
    </>
  );
}
