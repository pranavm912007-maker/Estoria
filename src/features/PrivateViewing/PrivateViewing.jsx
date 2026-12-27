
import {
  ArrowDownRight,
  CalendarDays,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import ViewingForm from "./ViewingForm";
import "./PrivateViewing.css";

export default function PrivateViewing({
  properties = [],
  selectedProperty = null,
}) {
  return (
    <section className="private-viewing-section" id="private-viewing">
      <div className="private-viewing-container">

        {/* TOP INTRODUCTION */}

        <div className="private-viewing-header">
          <span className="private-viewing-eyebrow">
            <CalendarDays size={15} />
            AN INVITATION TO EXPERIENCE
          </span>

          <h2>
            Some places deserve
            <br />
            to be <span>experienced.</span>
          </h2>

          <p>
            Discover the details, atmosphere and character of an
            ESTORIA property in person.
          </p>
        </div>

        {/* CONTEXT + BOOKING FORM */}

        <div className="private-viewing-content">

          <div className="private-viewing-intro">

            {/* EXPERIENCE CONTEXT */}

            <div className="private-viewing-context">
              <Sparkles size={20} />

              <h3>
                Beyond a viewing.
                <br />
                <span>A personal experience.</span>
              </h3>

              <p>
                A home is more than its photographs. Discover the
                atmosphere, appreciate the craftsmanship and
                experience every space in person. We'll make sure
                your visit feels relaxed, personal and entirely
                at your own pace.
              </p>

              <div className="private-viewing-highlights">
                <div>
                  <span>01</span>
                  <p>Personal guidance</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Explore every detail</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Your own pace</p>
                </div>
              </div>
            </div>

            {/* PRIVACY NOTE */}

            <div className="private-viewing-note">
              <ShieldCheck size={19} />
              <span>
                A personal and private property experience.
              </span>
            </div>

            {/* SELECTED PROPERTY */}

            {selectedProperty && (
              <div className="viewing-selected-property">
                <span>YOUR SELECTED PROPERTY</span>

                <div className="viewing-selected-card">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.name}
                  />

                  <div>
                    <h3>{selectedProperty.name}</h3>
                    <p>{selectedProperty.location}</p>
                    <span>{selectedProperty.price}</span>
                  </div>
                </div>
              </div>
            )}

            {/* SCROLL INDICATOR */}

            <div className="private-viewing-scroll">
              <ArrowDownRight size={18} />
              <span>BEGIN YOUR ENQUIRY</span>
            </div>

          </div>

          {/* BOOKING FORM */}

          <div className="private-viewing-form-wrapper">
            <ViewingForm
              properties={properties}
              selectedProperty={selectedProperty}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
