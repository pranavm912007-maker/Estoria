
import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "./LocationMap.css";

const locations = {
  Pune: {
    coordinates: [18.5204, 73.8567],
    label: "PUNE",
  },
  Lonavala: {
    coordinates: [18.7546, 73.4062],
    label: "LONAVALA",
  },
  Mumbai: {
    coordinates: [19.076, 72.8777],
    label: "MUMBAI",
  },
  Karjat: {
    coordinates: [18.9102, 73.3235],
    label: "KARJAT",
  },
};

function createMarkerIcon(selected) {
  return L.divIcon({
    className: "estoria-map-marker-wrapper",
    html: `<div class="estoria-map-marker ${selected ? "selected" : ""}">
      <span></span>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

function MapController({ location }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo(location.coordinates, 11, {
        duration: 1.4,
      });
    }
  }, [location, map]);

  return null;
}

export default function LocationMap({
  properties = [],
  selectedProperty = null,
  onSelectProperty,
}) {
  const [activeCity, setActiveCity] = useState(
    selectedProperty?.location?.split(",")[0] || "Pune"
  );

  useEffect(() => {
    if (selectedProperty) {
      setActiveCity(selectedProperty.location.split(",")[0]);
    }
  }, [selectedProperty]);

  const groupedProperties = useMemo(() => {
    return properties.reduce((groups, property) => {
      const city = property.location.split(",")[0];

      if (!groups[city]) {
        groups[city] = [];
      }

      groups[city].push(property);
      return groups;
    }, {});
  }, [properties]);

  const activeLocation = locations[activeCity] || locations.Pune;

  return (
    <section className="location-map-section" id="location-map">
      <div className="location-map-container">
        <div className="location-map-heading">
          <span className="location-map-eyebrow">
            <span></span>
            DISCOVER OUR LOCATIONS
          </span>

          <h2>
            A place for every
            <br />
            <span>way of living.</span>
          </h2>

          <p>
            Explore the destinations behind the ESTORIA collection
            and discover the properties available in each city.
          </p>
        </div>

        <div className="location-map-layout">
          <div className="location-map-canvas">
            <MapContainer
              center={[18.85, 73.35]}
              zoom={8}
              scrollWheelZoom={false}
              className="estoria-leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController location={activeLocation} />

              {Object.entries(groupedProperties).map(([city, cityProperties]) => {
                const location = locations[city];

                if (!location) return null;

                return (
                  <Marker
                    key={city}
                    position={location.coordinates}
                    icon={createMarkerIcon(activeCity === city)}
                    eventHandlers={{
                      click: () => setActiveCity(city),
                    }}
                  >
                    <Popup>
                      <strong>{location.label}</strong>
                      <br />
                      {cityProperties.length} ESTORIA{" "}
                      {cityProperties.length === 1 ? "PROPERTY" : "PROPERTIES"}
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>

            <div className="location-map-caption">
              <span>ESTORIA COLLECTION</span>
              <span>MAHARASHTRA, INDIA</span>
            </div>
          </div>

          <aside className="location-map-sidebar">
            <div className="location-sidebar-top">
              <span>EXPLORE BY DESTINATION</span>
              <span>
                {String(Object.keys(groupedProperties).length).padStart(2, "0")} LOCATIONS
              </span>
            </div>

            <div className="location-city-list">
              {Object.entries(groupedProperties).map(([city, cityProperties]) => (
                <button
                  key={city}
                  className={`location-city-button ${
                    activeCity === city ? "active" : ""
                  }`}
                  onClick={() => setActiveCity(city)}
                >
                  <span>{city.toUpperCase()}</span>
                  <span>
                    {String(cityProperties.length).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>

            <div className="location-property-list">
              <span className="location-property-label">
                PROPERTIES IN {activeCity.toUpperCase()}
              </span>

              {(groupedProperties[activeCity] || []).map((property) => (
                <button
                  className={`location-property-card ${
                    selectedProperty?.id === property.id ? "active" : ""
                  }`}
                  key={property.id}
                  onClick={() => onSelectProperty?.(property)}
                >
                  <img src={property.image} alt={property.name} />

                  <span className="location-property-info">
                    <strong>{property.name}</strong>
                    <span>{property.type}</span>
                    <span>{property.price}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>

        <p className="location-map-disclaimer">
          Map markers indicate approximate city locations, not exact property addresses.
        </p>
      </div>
    </section>
  );
}
