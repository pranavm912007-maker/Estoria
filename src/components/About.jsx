
import { ArrowUpRight, Award, Building2, ShieldCheck } from "lucide-react";
import ImageReveal from "../features/ImageReveal/ImageReveal";
import TextReveal from "../features/TextReveal/TextReveal";

export default function About() {
  const features = [
    {
      icon: <Award size={22} />,
      title: "Exceptional Selection",
      description:
        "Carefully curated properties with distinctive architecture and timeless design.",
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Trusted Experience",
      description:
        "A transparent and thoughtful approach to discovering your next property.",
    },
    {
      icon: <Building2 size={22} />,
      title: "Beyond Expectations",
      description:
        "Spaces that combine location, craftsmanship and extraordinary living.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-top">
        <div className="about-image">
          <ImageReveal>
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
              alt="Luxury architectural residence"
              loading="lazy"
            />
          </ImageReveal>

          <div className="about-image-label">
            <span>ESTORIA / PHILOSOPHY</span>
            <strong>Architecture meets emotion.</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">
            THE ESTORIA STORY
          </span>

          <TextReveal>
            <h2>
              More than
              <br />
              <span>four walls.</span>
            </h2>
          </TextReveal>

          <p className="about-lead">
            A home is not simply a place to live. It is a
            reflection of your aspirations, your personality
            and the life you want to create.
          </p>

          <p className="about-description">
            ESTORIA brings together exceptional architecture,
            thoughtfully selected properties and immersive
            technology to create a more meaningful property
            discovery experience.
          </p>

          <a href="#contact" className="about-link">
            GET TO KNOW US
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="about-features">
        {features.map((feature, index) => (
          <div className="about-feature" key={feature.title}>
            <span className="about-feature-number">
              0{index + 1}
            </span>

            <div className="about-feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
