import { useEffect } from "react";
import gsap from "gsap";
import "./IntroAnimation.css";

export default function IntroAnimation({ onComplete }) {
  useEffect(() => {
    const timer = gsap.timeline({
      onComplete,
    });

    timer
      .fromTo(
        ".intro-logo",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      )
      .fromTo(
        ".intro-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      )
      .fromTo(
        ".intro-tagline",
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "none" },
        "-=0.1"
      )
      .to(".intro-screen", {
        yPercent: -8,
        opacity: 0,
        duration: 0.4,
        delay: 0.4,
        ease: "power2.in",
      });

    return () => {
      timer.kill();
    };
  }, [onComplete]);

  return (
    <div className="intro-screen">
      <div className="intro-content">
        <h1 className="intro-logo">
          ESTORIA<span>.</span>
        </h1>

        <div className="intro-line" />

        <p className="intro-tagline">
          A WORLD BEYOND ORDINARY
        </p>
      </div>
    </div>
  );
}