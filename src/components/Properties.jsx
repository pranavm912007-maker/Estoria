
import { ArrowUpRight, BedDouble, Bath, MoveUpRight } from "lucide-react";
import ScrollReveal from "../features/ScrollReveal/ScrollReveal";
import ImageReveal from "../features/ImageReveal/ImageReveal";
import "../features/PropertyCardEffects/PropertyCardEffects.css";

const properties = [
  {
    id: "01",
    name: "The Glass Pavilion",
    type: "LUXURY BUNGALOW",
    location: "Pune, Maharashtra",
    price: "₹4.8 Cr",
    beds: 4,
    baths: 5,
    area: "4,200 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    id: "02",
    name: "Azure Heights",
    type: "MODERN VILLA",
    location: "Lonavala, Maharashtra",
    price: "₹6.2 Cr",
    beds: 5,
    baths: 6,
    area: "5,800 sq.ft",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "03",
    name: "The Urban Residence",
    type: "PREMIUM APARTMENT",
    location: "Mumbai, Maharashtra",
    price: "₹2.1 Cr",
    beds: 3,
    baths: 3,
    area: "1,850 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "04",
    name: "Skyline Penthouse",
    type: "LUXURY PENTHOUSE",
    location: "Pune, Maharashtra",
    price: "₹8.5 Cr",
    beds: 4,
    baths: 4,
    area: "3,600 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "05",
    name: "The Countryside Estate",
    type: "MODERN FARMHOUSE",
    location: "Karjat, Maharashtra",
    price: "₹3.6 Cr",
    beds: 4,
    baths: 4,
    area: "6,000 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
  },
];

function PropertyCard({ property }) {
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
          onClick={() => {
            document.getElementById("explore")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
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

export default function Properties() {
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
            <PropertyCard property={property} />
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
