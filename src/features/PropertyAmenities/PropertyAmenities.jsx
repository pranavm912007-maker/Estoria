
import {
  Waves,
  Trees,
  CarFront,
  ShieldCheck,
  Dumbbell,
  Wifi,
  Sparkles,
  Flower2,
  House,
  Sun,
  Coffee,
  Wind,
} from "lucide-react";

import "./PropertyAmenities.css";

const amenitiesByProperty = {
  "glass-pavilion": [
    { name: "Infinity Pool", detail: "Private outdoor swimming pool", icon: Waves },
    { name: "Landscaped Garden", detail: "Beautiful outdoor green spaces", icon: Trees },
    { name: "Smart Home", detail: "Integrated home automation", icon: Wifi },
    { name: "Private Parking", detail: "Dedicated vehicle parking", icon: CarFront },
    { name: "24/7 Security", detail: "Controlled property access", icon: ShieldCheck },
    { name: "Fitness Space", detail: "Private wellness area", icon: Dumbbell },
  ],

  "azure-heights": [
    { name: "Private Pool", detail: "Exclusive swimming experience", icon: Waves },
    { name: "Garden Terrace", detail: "Relaxing outdoor surroundings", icon: Flower2 },
    { name: "Smart Living", detail: "Modern home technology", icon: Wifi },
    { name: "Private Parking", detail: "Dedicated vehicle parking", icon: CarFront },
    { name: "Security", detail: "Secure residential environment", icon: ShieldCheck },
    { name: "Outdoor Lounge", detail: "Space to relax and entertain", icon: Sun },
  ],

  "urban-residence": [
    { name: "Fitness Centre", detail: "Dedicated workout facilities", icon: Dumbbell },
    { name: "Secure Parking", detail: "Resident parking facilities", icon: CarFront },
    { name: "Smart Living", detail: "Modern connected living", icon: Wifi },
    { name: "24/7 Security", detail: "Controlled building access", icon: ShieldCheck },
    { name: "Residents Lounge", detail: "Shared relaxation space", icon: Coffee },
    { name: "Climate Control", detail: "Comfort-focused interiors", icon: Wind },
  ],

  "skyline-penthouse": [
    { name: "Rooftop Pool", detail: "Private elevated pool experience", icon: Waves },
    { name: "Sky Terrace", detail: "Expansive outdoor views", icon: Sun },
    { name: "Smart Home", detail: "Integrated home automation", icon: Wifi },
    { name: "Private Parking", detail: "Dedicated vehicle parking", icon: CarFront },
    { name: "Premium Security", detail: "Secure private access", icon: ShieldCheck },
    { name: "Private Lounge", detail: "Exclusive relaxation space", icon: Coffee },
  ],

  "countryside-estate": [
    { name: "Private Pool", detail: "Open-air swimming experience", icon: Waves },
    { name: "Estate Gardens", detail: "Expansive landscaped grounds", icon: Trees },
    { name: "Outdoor Lounge", detail: "Enjoy the countryside outdoors", icon: Sun },
    { name: "Private Parking", detail: "Dedicated vehicle parking", icon: CarFront },
    { name: "Smart Home", detail: "Modern home technology", icon: Wifi },
    { name: "Secure Estate", detail: "Private property access", icon: ShieldCheck },
  ],
};

export default function PropertyAmenities({ property }) {
  if (!property) return null;

  const amenities = amenitiesByProperty[property.tourId] || [];

  return (
    <section className="property-amenities">
      <div className="amenities-heading">
        <span>DESIGNED AROUND YOUR LIFESTYLE</span>
        <h2>
          More than a home.
          <br />
          <em>A complete experience.</em>
        </h2>
        <p>
          Explore the thoughtful amenities and facilities that make
          this property exceptional.
        </p>
      </div>

      <div className="amenities-grid">
        {amenities.map((amenity, index) => {
          const Icon = amenity.icon;

          return (
            <div className="amenity-card" key={amenity.name}>
              <span className="amenity-number">
                0{index + 1}
              </span>

              <div className="amenity-icon">
                <Icon size={25} strokeWidth={1.4} />
              </div>

              <h3>{amenity.name}</h3>
              <p>{amenity.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
