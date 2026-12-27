
import { ArrowUpRight, BedDouble, Bath, MoveUpRight } from "lucide-react";
import ScrollReveal from "../features/ScrollReveal/ScrollReveal";
import ImageReveal from "../features/ImageReveal/ImageReveal";
import properties from "../data/properties";
import "../features/PropertyCardEffects/PropertyCardEffects.css";

function PropertyCard({ property, onExplore }) {
  return (
    <article className="property-card">
      <div className="property-image">
        <ImageReveal>
          <img src={property.image} alt={property.name} loading="lazy" />
        </ImageReveal>

        {property.featured && (
          <span className="property-badge">FEATURED</span>
        )}

        <span className="property-number">{property.id}</span>

        <button
          className="property-arrow"
          aria-label={`Explore ${property.name}`}
          onClick={() => onExplore(property)}
        >
          <ArrowUpRight size={21} />
        </button>
      </div>

      <div className="property-info">
        <div className="property-heading">
          <div>
            <span className="property-type">{property.type}</span>
            <h3>{property.name}</h3>
            <p>{property.location}</p>
          </div>

          <div className="property-price">
            <span>STARTING FROM</span>
            <strong>{property.price}</strong>
          </div>
        </div>

        <div className="property-details">
          <span><BedDouble size={16} /> {property.beds} Beds</span>
          <span><Bath size={16} /> {property.baths} Baths</span>
          <span><MoveUpRight size={16} /> {property.area}</span>
        </div>
      </div>
    </article>
  );
}

export default function Properties({ onExplore }) {
  return (
    <section className="properties-section" id="properties">
      <ScrollReveal>
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              CURATED COLLECTION / 2026
            </span>

            <h2>
              Spaces worth
              <br />
              <span>discovering.</span>
            </h2>
          </div>

          <p>
            A collection of exceptional properties, selected
            for those who appreciate architecture, design
            and extraordinary living.
          </p>
        </div>
      </ScrollReveal>

      <div className="properties-grid">
        {properties.map((property, index) => (
          <ScrollReveal key={property.id} delay={index * 0.12}>
            <PropertyCard
              property={property}
              onExplore={onExplore}
            />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="properties-footer">
          <span>01 — 05 / OUR COLLECTION</span>
          <span>EXCEPTIONAL SPACES. EXTRAORDINARY LIVING.</span>
        </div>
      </ScrollReveal>
    </section>
  );
}
