import React from "react";

export const Team = (props) => {
  const imageIsRight = props.imagePosition === "right";

  return (
    <section id="team" className="tech-section tech-team" aria-labelledby="team-title">
      <div className="container">
        <div className="row">
          <div
            className={`col-xs-12 col-md-6 tech-section-visual tech-team-visual${
              imageIsRight ? " col-md-push-6" : ""
            }`}
          >
            <img
              src={props.image || "img/2148634770.jpg"}
              className="img-responsive"
              alt="Equipe colaborando em um projeto digital"
            />
          </div>
          <div
            className={`col-xs-12 col-md-6 tech-section-copy${
              imageIsRight ? " col-md-pull-6" : ""
            }`}
          >
            <div className="about-text">
              <p className="tech-section-eyebrow">Feito em colaboração</p>
              <h2 id="team-title">{props.data.title}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
              <a className="tech-inline-link" href="#contact">
                Vamos criar juntos <i className="fa fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
