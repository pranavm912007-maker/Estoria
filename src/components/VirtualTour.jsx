
import { useEffect, useRef, useState } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";

import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ZoomIn,
  ZoomOut,
  Maximize,
  Compass,
  Home,
} from "lucide-react";

import glassPavilion from "../tours/glassPavilion";
import azureHeights from "../tours/azureHeights";
import urbanResidence from "../tours/urbanResidence";
import skylinePenthouse from "../tours/skylinePenthouse";
import countrysideEstate from "../tours/countrysideEstate";

const properties = [
  glassPavilion,
  azureHeights,
  urbanResidence,
  skylinePenthouse,
  countrysideEstate,
];

export default function VirtualTour({ selectedPropertyId }) {
  const viewerRef = useRef(null);
  const viewerInstance = useRef(null);

  const [activeProperty, setActiveProperty] = useState("glass-pavilion");
  const [activeScene, setActiveScene] = useState("entrance");

  const property = properties.find(
    (item) => item.id === activeProperty
  );

  const scenes = property?.scenes || [];

  const current =
    scenes.find((scene) => scene.id === activeScene) ||
    scenes[0];

  // Load the property selected from the Property Details page.
  useEffect(() => {
    if (!selectedPropertyId) return;

    const selected = properties.find(
      (item) => item.id === selectedPropertyId
    );

    if (selected) {
      setActiveProperty(selected.id);
      setActiveScene(selected.scenes[0]?.id || "");
    }
  }, [selectedPropertyId]);

  useEffect(() => {
    if (!viewerRef.current || !scenes.length) return;

    let viewer;

    const initializeViewer = async () => {
      viewer = new Viewer({
        container: viewerRef.current,
        caption: "ESTORIA — VIRTUAL ESTATE TOUR",
        navbar: false,
        defaultZoomLvl: 0,
        mousewheel: true,
        plugins: [
          VirtualTourPlugin.withConfig({
            positionMode: "manual",
            renderMode: "3d",
            nodes: scenes,
            startNodeId: scenes[0].id,
          }),
        ],
      });

      viewerInstance.current = viewer;

      const virtualTour = viewer.getPlugin(VirtualTourPlugin);

      virtualTour.addEventListener("node-changed", (event) => {
        setActiveScene(event.node.id);
      });
    };

    initializeViewer();

    return () => {
      if (viewer) {
        viewer.destroy();
      }

      viewerInstance.current = null;
    };
  }, [activeProperty]);

  const getTour = () =>
    viewerInstance.current?.getPlugin(VirtualTourPlugin);

  const moveTo = (nodeId) => {
    getTour()?.setCurrentNode(nodeId);
  };

  const rotate = (horizontal, vertical) => {
    const viewer = viewerInstance.current;
    if (!viewer) return;

    const position = viewer.getPosition();

    viewer.animate({
      yaw: position.yaw + horizontal,
      pitch: Math.max(
        -Math.PI / 2,
        Math.min(
          Math.PI / 2,
          position.pitch + vertical
        )
      ),
      speed: 500,
    });
  };

  const zoom = (amount) => {
    const viewer = viewerInstance.current;
    if (!viewer) return;

    viewer.zoom(viewer.getZoomLevel() + amount);
  };

  const toggleFullscreen = () => {
    viewerInstance.current?.toggleFullscreen();
  };

  const selectProperty = (id) => {
    const selected = properties.find(
      (item) => item.id === id
    );

    setActiveProperty(id);
    setActiveScene(selected?.scenes[0]?.id || "");
  };

  const sceneNumber = scenes.findIndex(
    (scene) => scene.id === current?.id
  ) + 1;

  return (
    <section className="virtual-tour-section" id="virtual-tour">
      <div className="virtual-tour-heading">
        <span className="section-eyebrow">
          ESTORIA / IMMERSIVE EXPERIENCE
        </span>

        <h2>
          Explore beyond
          <br />
          <span>the ordinary.</span>
        </h2>

        <p>
          Choose your property and experience its spaces
          through an immersive virtual tour.
        </p>
      </div>

      <div className="property-tour-selector">
        <div className="property-selector-label">
          <Home size={17} />
          <span>SELECT A PROPERTY</span>
        </div>

        <div className="property-selector-list">
          {properties.map((item) => (
            <button
              key={item.id}
              className={
                activeProperty === item.id ? "active" : ""
              }
              onClick={() => selectProperty(item.id)}
            >
              <span>{item.name}</span>
              <small>{item.type}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="selected-property-info">
        <div>
          <span>{property?.type}</span>
          <h3>{property?.name}</h3>
          <p>{property?.location}</p>
        </div>

        <strong>{property?.price}</strong>
      </div>

      <div className="virtual-tour-layout">
        <div className="virtual-tour-main">
          {current ? (
            <>
              <div className="tour-topbar">
                <span>
                  <span className="live-dot" />
                  VIRTUAL TOUR
                </span>

                <span>{current.name.toUpperCase()}</span>
              </div>

              <div className="panorama-wrapper">
                <div
                  className="panorama-container"
                  ref={viewerRef}
                />

                <div className="panorama-location">
                  <span>{property?.name}</span>

                  <strong>{current.name}</strong>

                  <small>
                    VIEWING LOCATION{" "}
                    {String(sceneNumber).padStart(2, "0")}
                    {" / "}
                    {String(scenes.length).padStart(2, "0")}
                  </small>
                </div>
              </div>

              <div className="tour-bottom-bar">
                <span>DRAG TO LOOK AROUND</span>
                <span>SCROLL TO ZOOM</span>
              </div>

              <div className="tour-controls">
                <div className="direction-controls">
                  <button
                    onClick={() => rotate(0, 0.25)}
                    aria-label="Look up"
                  >
                    <ArrowUp />
                  </button>

                  <div>
                    <button
                      onClick={() => rotate(-0.3, 0)}
                      aria-label="Look left"
                    >
                      <ArrowLeft />
                    </button>

                    <button
                      onClick={() => rotate(0.3, 0)}
                      aria-label="Look right"
                    >
                      <ArrowRight />
                    </button>
                  </div>

                  <button
                    onClick={() => rotate(0, -0.25)}
                    aria-label="Look down"
                  >
                    <ArrowDown />
                  </button>
                </div>

                <div className="zoom-controls">
                  <button
                    onClick={() => zoom(10)}
                    aria-label="Zoom in"
                  >
                    <ZoomIn />
                  </button>

                  <button
                    onClick={() => zoom(-10)}
                    aria-label="Zoom out"
                  >
                    <ZoomOut />
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    aria-label="Fullscreen"
                  >
                    <Maximize />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="tour-coming-soon">
              <Compass size={38} />

              <h3>Virtual Tour Coming Soon</h3>

              <p>
                The immersive experience for this property
                is being prepared.
              </p>
            </div>
          )}
        </div>

        <aside className="tour-sidebar">
          <div className="tour-sidebar-heading">
            <Compass size={21} />

            <div>
              <strong>Explore Estate</strong>
              <span>
                {scenes.length} VIEWING LOCATIONS
              </span>
            </div>
          </div>

          <div className="tour-scene-list">
            {scenes.map((scene, index) => (
              <button
                key={scene.id}
                className={
                  activeScene === scene.id ? "active" : ""
                }
                onClick={() => moveTo(scene.id)}
              >
                <span className="scene-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="scene-name">
                  {scene.name}
                </span>

                <ArrowRight size={16} />
              </button>
            ))}
          </div>

          <div className="tour-sidebar-footer">
            SELECT A LOCATION TO EXPLORE
          </div>
        </aside>
      </div>
    </section>
  );
}
