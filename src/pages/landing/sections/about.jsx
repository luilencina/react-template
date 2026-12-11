import React from "react";

export const About = (props) => {
  const imageIsLeft = props.imagePosition === "left";

  return (
    <section
      id="about"
      className="tech-section tech-about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="row">
          <div
            className={`col-xs-12 col-md-6 tech-section-copy${
              imageIsLeft ? " col-md-push-6" : ""
            }`}
          >
            <p className="tech-section-eyebrow">Sobre a parceria</p>
            <div className="about-text">
              <h2 id="about-title">{props.data.title}</h2>
              <p className="paragraph">{props.data ? props.data.paragraph : "loading..."}</p>
              <h3>{props.data.whyTitle}</h3>
              <div className="tech-check-list">
                {[...(props.data.Why || []), ...(props.data.Why2 || [])].map(
                  (item, index) => (
                    <span key={`${item}-${index}`}>
                      <i className="fa fa-check" aria-hidden="true" />
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>         
          </div>
          <div
            className={`col-xs-12 col-md-6 tech-section-visual tech-about-visual${
              imageIsLeft ? " col-md-pull-6" : ""
            }`}
          >
            <img
              src={props.image || "img/bout.jpg"}
              className="img-responsive"
              alt="Experiência digital criada para uma marca"
            />
            <div className="tech-image-float-note">
              <span className="tech-image-float-dot" />
              Pensado para pessoas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
