import React from "react";

export const Team = (props) => {
  return (
    <section id="team" aria-labelledby="team-title">
      <div className="container">
        <div className="row d-flex">
          <div className="col-xs-12 col-md-6">
            <img src="img/2148634770.jpg" className="img-responsive" alt="" />
          </div>
          <div className="col-xs-12 col-md-6">
            <div className="about-text">
              <h2 id="team-title">Lorem ipsum</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
