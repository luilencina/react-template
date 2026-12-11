import React from "react";

export const About = (props) => {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="row d-flex">
        <div className="col-xs-12 col-md-6">
            <div className="about-text">
              <h2 id="about-title">Sobre nós</h2>
              <p className="paragraph">{props.data ? props.data.paragraph : "loading..."}</p>
              <h3>Por que nos escolher?</h3>
              <div className="list-style">
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {props.data
                      ? props.data.Why.map((d, i) => (
                          <li key={`${d}-${i}`}>{d}</li>
                        ))
                      : "loading"}
                  </ul>
                </div>
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {props.data
                      ? props.data.Why2.map((d, i) => (
                          <li key={`${d}-${i}`}> {d}</li>
                        ))
                      : "loading"}
                  </ul>
                </div>
              </div>
            </div>         
        </div>
            <div className="col-xs-12 col-md-6">
              {" "}
              <img src="img/bout.jpg" className="img-responsive" alt="" />{" "}
            </div>
      </div>
      </div>
    </section>
  );
};
