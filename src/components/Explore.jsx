
import { useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Move,
  Rotate3D,
  Maximize2,
} from "lucide-react";

export default function Explore() {
  const [activeView, setActiveView] = useState("Exterior");

  const views = [
    {
      name: "Exterior",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=90",
    },
    {
      name: "Living Room",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
    },
    {
      name: "Interior",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    },
  ];

  const currentView = views.find(
    (view) => view.name === activeView
  );

  return (
    <section className="explore-section" id="explore">
      <div className="explore-heading">
        <span className="section-eyebrow">
          IMMERSIVE PROPERTY EXPERIENCE
        </span>

        <h2>
          Don't just see it.
          <br />
          <span>Step inside.</span>
        </h2>

        <p>
          Experience properties from anywhere in the world.
          Explore every corner, discover every detail and
          find your next home through immersive virtual tours.
        </p>
      </div>

      <div className="explore-viewer">
        <img
          key={currentView.image}
          src={currentView.image}
          alt={`${activeView} property preview`}
        />

        <div className="explore-viewer-overlay" />

        <div className="viewer-top">
          <span>
            <span className="live-dot" />
            VIRTUAL PROPERTY PREVIEW
          </span>

          <span className="viewer-location">
            ESTORIA / VILLA 001
          </span>
        </div>

        <div className="viewer-center">
          <div className="viewer-compass">
            <Compass size={30} />
          </div>
          <span>IMMERSIVE 360° EXPERIENCE</span>
          <h3>{activeView}</h3>
        </div>

        <div className="viewer-bottom">
          <div className="viewer-controls">
            <Move size={16} />
            <span>DRAG TO EXPLORE</span>
          </div>

          <div className="viewer-actions">
            {views.map((view) => (
              <button
                key={view.name}
                className={
                  activeView === view.name ? "active" : ""
                }
                onClick={() => setActiveView(view.name)}
              >
                {view.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="explore-footer">
        <div className="explore-feature">
          <Rotate3D size={22} />
          <div>
            <strong>360° Perspective</strong>
            <span>Look around every space.</span>
          </div>
        </div>

        <div className="explore-feature">
          <Compass size={22} />
          <div>
            <strong>Free Navigation</strong>
            <span>Move between viewing points.</span>
          </div>
        </div>

        <div className="explore-feature">
          <Maximize2 size={22} />
          <div>
            <strong>Immersive Viewing</strong>
            <span>Experience properties in detail.</span>
          </div>
        </div>

        <a href="#properties" className="explore-link">
          DISCOVER PROPERTIES
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
