import React from "react";

export const Services = (props) => {
  const services = [...(props.data.line || []), ...(props.data.line2 || [])];

  return (
    <section
      id="services"
      className="tech-section tech-services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="tech-section-heading">
          <p className="tech-section-eyebrow">{props.data.eyebrow}</p>
          <h2 id="services-title">{props.data.title}</h2>
          <p>
            Um conjunto de soluções conectado para tirar boas ideias do papel.
          </p>
        </div>
        <div className="row tech-service-grid">
          {services.map((service, index) => (
            <div
              key={`${service.name}-${index}`}
              className="col-xs-12 col-sm-6 col-lg-4"
            >
              <article
                className={`tech-service-card${index === 0 ? " is-featured" : ""}`}
              >
                <span className="tech-service-icon">
                  <i className={service.icon} aria-hidden="true" />
                </span>
                <h3>{service.name}</h3>
                <p>{service.text}</p>
                <span className="tech-service-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
