
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-tag, .hero-title, .hero-description, .hero-actions", {
        y: 45,
        opacity: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: "power3.out",
        delay: 0.3,
      });

      gsap.from(".hero-image", {
        scale: 1.15,
        duration: 2,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (event) => {
    if (window.innerWidth < 768) return;

    const rect = heroRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imageRef.current, {
      x: x * -18,
      y: y * -12,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, {
      x: 0,
      y: 0,
      duration: 1,
      ease: "power3.out",
    });
  };

  return (
    <section
      className="hero"
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-image-wrapper">
        <div
          className="hero-image"
          ref={imageRef}
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-tag">
          <span className="hero-dot" />
          DISCOVER EXCEPTIONAL LIVING
        </div>

        <h1 className="hero-title">
          Find a Place
          <br />
          Beyond <span>Ordinary.</span>
        </h1>

        <p className="hero-description">
          Discover extraordinary properties, exceptional
          architecture and spaces that redefine the meaning
          of home.
        </p>

        <div className="hero-actions">
          <a href="#properties" className="hero-primary">
            Explore Properties
            <ArrowUpRight size={18} />
          </a>

          <a href="#virtual-tour" className="hero-secondary">
            Discover 360°
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-location">
          <span>01 / 05</span>
          <span>EXCEPTIONAL PROPERTIES</span>
        </div>

        <a href="#properties" className="scroll-indicator">
          SCROLL TO EXPLORE
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}
