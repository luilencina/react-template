import React from "react";

export const Gallery = (props) => {
  const imageIsLeft = props.imagePosition === "left";

  return (
    <section
      id="gallery"
      className="tech-section tech-gallery"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="row">
          <div
            className={`col-xs-12 col-md-5 tech-gallery-copy${
              imageIsLeft ? " col-md-push-7" : ""
            }`}
          >
            <p className="tech-section-eyebrow">Uma nova perspectiva</p>
            <h2 id="gallery-title">
              {props.data ? props.data.title : "loading..."}
            </h2>
            <a className="tech-inline-link" href="#contact">
              Descubra o que podemos criar
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div
            className={`col-xs-12 col-md-7 tech-gallery-visual${
              imageIsLeft ? " col-md-pull-5" : ""
            }`}
          >
            <img
              src={props.image || "img/bout.jpg"}
              className="img-responsive"
              alt="Projeto digital em destaque"
            />
            <span className="tech-gallery-orb" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};
