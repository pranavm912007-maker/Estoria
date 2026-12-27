
import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

export default function PropertyGallery({ property }) {
  const images = property.gallery?.length
    ? property.gallery
    : [property.image];

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const showPrevious = () => {
    setActiveImage((current) =>
      (current - 1 + images.length) % images.length
    );
  };

  const showNext = () => {
    setActiveImage((current) =>
      (current + 1) % images.length
    );
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, images.length]);

  return (
    <div className="property-gallery">
      <div className="gallery-main">
        <img
          src={images[activeImage]}
          alt={`${property.name} - View ${activeImage + 1}`}
          onClick={() => setLightboxOpen(true)}
        />

        <button
          className="gallery-expand"
          onClick={() => setLightboxOpen(true)}
          aria-label="View full-screen image"
        >
          <Maximize2 size={19} />
        </button>

        <span className="gallery-counter">
          {String(activeImage + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
      </div>

      <div className="gallery-thumbnails">
        {images.map((image, index) => (
          <button
            key={image}
            className={`gallery-thumbnail ${
              activeImage === index ? "active" : ""
            }`}
            onClick={() => setActiveImage(index)}
            aria-label={`View image ${index + 1}`}
          >
            <img src={image} alt={`${property.name} view ${index + 1}`} />
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <div
          className="gallery-lightbox"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-arrow lightbox-previous"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>

          <img
            className="lightbox-image"
            src={images[activeImage]}
            alt={`${property.name} - Full-screen view`}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>

          <span className="lightbox-counter">
            {String(activeImage + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}
