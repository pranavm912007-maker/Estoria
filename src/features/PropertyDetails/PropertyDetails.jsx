
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Bath,
  MoveUpRight,
  MapPin,
  Check,
  CalendarDays,
} from "lucide-react";

import PropertyGallery from "./PropertyGallery";
import EMICalculator from "./EMICalculator";
import PropertyAmenities from "../PropertyAmenities/PropertyAmenities";

import "./PropertyGallery.css";

export default function PropertyDetails({
  property,
  onBack,
  onExplore3D,
  onBookViewing,
  onViewLocation,
}) {
  if (!property) return null;

  return (
    <section className="property-details-page">
      <div className="property-details-top">
        <button className="property-back" onClick={onBack}>
          <ArrowLeft size={18} />
          BACK TO COLLECTION
        </button>

        <span>ESTORIA / PROPERTY {property.id}</span>
      </div>

      <div className="property-details-hero">
        <img src={property.image} alt={property.name} />

        <div className="property-details-overlay" />

        <div className="property-details-hero-content">
          <span>{property.type}</span>
          <h1>{property.name}</h1>

          <p>
            <MapPin size={16} />
            {property.location}
          </p>
        </div>

        <div className="property-details-price">
          <span>PROPERTY PRICE</span>
          <strong>{property.price}</strong>
        </div>
      </div>

      <PropertyGallery property={property} />

      <div className="property-booking-strip">
        <div>
          <span>EXPERIENCE IT IN PERSON</span>
          <h3>Discover {property.name}.</h3>
          <p>Arrange a personal visit to explore every detail.</p>
        </div>

        <div className="property-booking-actions">
          <button
            className="property-location-button"
            onClick={() => onViewLocation(property)}
          >
            <MapPin size={18} />
            VIEW LOCATION
            <ArrowUpRight size={18} />
          </button>

          <button
            className="property-booking-button"
            onClick={() => onBookViewing(property)}
          >
            <CalendarDays size={18} />
            BOOK A PRIVATE VIEWING
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>

      <div className="property-details-content">
        <div className="property-details-main">
          <span className="section-eyebrow">
            DISCOVER THE PROPERTY
          </span>

          <h2>
            A space designed
            <br />
            <span>for extraordinary living.</span>
          </h2>

          <p className="property-description">
            {property.description}
          </p>

          <div className="property-highlights">
            <h3>Property Highlights</h3>

            {property.highlights.map((highlight) => (
              <div key={highlight}>
                <Check size={17} />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="property-specifications">
          <span className="section-eyebrow">
            PROPERTY OVERVIEW
          </span>

          <h3>Specifications</h3>

          <div className="specification-item">
            <BedDouble size={21} />
            <div>
              <strong>{property.beds}</strong>
              <span>Bedrooms</span>
            </div>
          </div>

          <div className="specification-item">
            <Bath size={21} />
            <div>
              <strong>{property.baths}</strong>
              <span>Bathrooms</span>
            </div>
          </div>

          <div className="specification-item">
            <MoveUpRight size={21} />
            <div>
              <strong>{property.area}</strong>
              <span>Total Area</span>
            </div>
          </div>

          <div className="specification-item">
            <MapPin size={21} />
            <div>
              <strong>{property.location}</strong>
              <span>Location</span>
            </div>
          </div>

          <button
            className="property-explore-3d"
            onClick={() => onExplore3D(property)}
          >
            EXPLORE IN 3D
            <ArrowUpRight size={19} />
          </button>
        </aside>

        <PropertyAmenities property={property} />
      </div>

      <EMICalculator property={property} />
    </section>
  );
}
