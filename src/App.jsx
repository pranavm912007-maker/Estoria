
import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Properties from "./components/Properties";
import Explore from "./components/Explore";
import About from "./components/About";
import Contact from "./components/Contact";
import VirtualTour from "./components/VirtualTour";

import IntroAnimation from "./features/IntroAnimation/IntroAnimation";
import ScrollProgress from "./features/ScrollProgress/ScrollProgress";
import SectionTransitions from "./features/SectionTransitions/SectionTransitions";

import PropertyDetails from "./features/PropertyDetails/PropertyDetails";
import "./features/PropertyDetails/PropertyDetails.css";

import PrivateViewing from "./features/PrivateViewing/PrivateViewing";
import LocationMap from "./features/LocationMap/LocationMap";

import AIConcierge from "./features/AIConcierge/AIConcierge";

import properties from "./data/properties";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedTourId, setSelectedTourId] = useState("glass-pavilion");
  const [selectedViewingProperty, setSelectedViewingProperty] = useState(null);
  const [selectedMapProperty, setSelectedMapProperty] = useState(null);

  const previousScrollPosition = useRef(0);

  // Track previous selections to prevent automatic scrolling on initial load.
  const previousSelection = useRef({
    selectedProperty,
    selectedTourId,
    selectedViewingProperty,
    selectedMapProperty,
  });

  useEffect(() => {
    const previous = previousSelection.current;

    const propertyChanged = previous.selectedProperty !== selectedProperty;
    const tourChanged = previous.selectedTourId !== selectedTourId;
    const viewingChanged =
      previous.selectedViewingProperty !== selectedViewingProperty;
    const mapChanged = previous.selectedMapProperty !== selectedMapProperty;

    // Update previous selections before performing any scrolling.
    previousSelection.current = {
      selectedProperty,
      selectedTourId,
      selectedViewingProperty,
      selectedMapProperty,
    };

    if (selectedProperty && propertyChanged) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (selectedViewingProperty && viewingChanged) {
      requestAnimationFrame(() => {
        document.getElementById("private-viewing")?.scrollIntoView({
          behavior: "smooth",
        });
      });
    } else if (selectedMapProperty && mapChanged) {
      requestAnimationFrame(() => {
        document.getElementById("location-map")?.scrollIntoView({
          behavior: "smooth",
        });
      });
    } else if (selectedTourId && tourChanged) {
      requestAnimationFrame(() => {
        document.getElementById("virtual-tour")?.scrollIntoView({
          behavior: "smooth",
        });
      });
    }
  }, [
    selectedProperty,
    selectedTourId,
    selectedViewingProperty,
    selectedMapProperty,
  ]);

  const handleExplore3D = (property) => {
    setSelectedViewingProperty(null);
    setSelectedMapProperty(null);
    setSelectedTourId(property.tourId);
    setSelectedProperty(null);
  };

  const handleBookViewing = (property) => {
    setSelectedViewingProperty(property);
    setSelectedMapProperty(null);
    setSelectedTourId("");
    setSelectedProperty(null);
  };

  const handleViewLocation = (property) => {
    setSelectedViewingProperty(null);
    setSelectedTourId("");
    setSelectedMapProperty(property);
    setSelectedProperty(null);
  };

  return (
    <>
      <ScrollProgress />

      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {!selectedProperty && <Navbar />}

      {selectedProperty ? (
        <PropertyDetails
          property={selectedProperty}
          onBack={() => {
            setSelectedTourId("");
            setSelectedProperty(null);
            setSelectedViewingProperty(null);
            setSelectedMapProperty(null);

            requestAnimationFrame(() => {
              window.scrollTo({
                top: previousScrollPosition.current,
                behavior: "smooth",
              });
            });
          }}
          onExplore3D={handleExplore3D}
          onBookViewing={handleBookViewing}
          onViewLocation={handleViewLocation}
        />
      ) : (
        <main>
          <Hero />
          <SectionTransitions />

          <Properties
            onExplore={(property) => {
              previousScrollPosition.current = window.scrollY;
              setSelectedViewingProperty(null);
              setSelectedMapProperty(null);
              setSelectedProperty(property);
            }}
          />

          <SectionTransitions />

          <PrivateViewing
            properties={properties}
            selectedProperty={selectedViewingProperty}
          />

          <SectionTransitions />

          <Explore />
          <SectionTransitions />

          <VirtualTour selectedPropertyId={selectedTourId} />
          <SectionTransitions />

          <LocationMap
            properties={properties}
            selectedProperty={selectedMapProperty}
            onSelectProperty={setSelectedMapProperty}
          />

          <SectionTransitions />

          <About />
          <SectionTransitions />

          <Contact />
        </main>
      )}

      <AIConcierge
        properties={properties}
        visible={!showIntro}
      />
    </>
  );
}

export default App;
