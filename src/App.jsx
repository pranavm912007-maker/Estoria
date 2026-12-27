import { useState } from "react";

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

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <ScrollProgress />

      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      <Navbar />

      <main>
        <Hero />
        <SectionTransitions />

        <Properties />
        <SectionTransitions />

        <Explore />
        <SectionTransitions />

        <VirtualTour />
        <SectionTransitions />

        <About />
        <SectionTransitions />

        <Contact />
      </main>
    </>
  );
}

export default App;