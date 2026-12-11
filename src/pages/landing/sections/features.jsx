import React from "react";

export const Features = ({ data, image, imagePosition = "center" }) => {
  return (
    <section
      style={{ paddingBottom: 0, paddingTop: 0 }}
      id="features"
      aria-labelledby="features-title"
    >
      <div
        className="tech-feature-banner"
        style={{
          ...(image
            ? {
                backgroundImage: `linear-gradient(100deg, var(--background-overlay), rgba(9, 8, 14, 0.48)), url("${image}")`,
              }
            : {}),
          backgroundPosition: `${imagePosition} center`,
        }}
      >
        <div className="container">
          <div className="tech-feature-content">
            <p className="tech-section-eyebrow">Construído para evoluir</p>
            <h2 id="features-title">{data ? data.title : "Loading"}</h2>
            <p>{data ? data.subtitle : ""}</p>
            <div className="tech-feature-tags">
              <span>Experiência fluida</span>
              <span>Design consistente</span>
              <span>Base escalável</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
