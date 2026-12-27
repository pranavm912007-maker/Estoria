import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ImageReveal.css";

gsap.registerPlugin(ScrollTrigger);

export default function ImageReveal({ children, className = "" }) {
  const imageRef = useRef(null);

  useEffect(() => {
    const element = imageRef.current;

    const animation = gsap.fromTo(
      element,
      {
        clipPath: "inset(15% 0 15% 0)",
        scale: 1.08,
        opacity: 0.7,
      },
      {
        clipPath: "inset(0% 0 0% 0)",
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return (
    <div ref={imageRef} className={`image-reveal ${className}`}>
      {children}
    </div>
  );
}