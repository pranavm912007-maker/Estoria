
import { ArrowDownRight, CalendarDays, ShieldCheck } from "lucide-react";
import ViewingForm from "./ViewingForm";
import "./PrivateViewing.css";

export default function PrivateViewing({
  properties = [],
  selectedProperty = null,
}) {
  return (
    <section className="private-viewing-section" id="private-viewing">
      <div className="private-viewing-container">
        <div className="private-viewing-intro">
          <span className="private-viewing-eyebrow">
            <CalendarDays size={15} />
            AN INVITATION TO EXPERIENCE
          </span>

          <h2>
            Some places
            <br />
            deserve to be <span>experienced.</span>
          </h2>

          <p>
            Discover the details, atmosphere and character of an ESTORIA
            property in person. Arrange a private visit at your convenience.
          </p>

          <div className="private-viewing-note">
            <ShieldCheck size={19} />
            <span>A personal and private property experience.</span>
          </div>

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

          <div className="private-viewing-scroll">
            <ArrowDownRight size={18} />
            <span>BEGIN YOUR ENQUIRY</span>
          </div>
        </div>

        <div className="private-viewing-form-wrapper">
          <ViewingForm
            properties={properties}
            selectedProperty={selectedProperty}
          />
        </div>
      </div>
    </section>
  );
}
