import React from "react";
import { Link } from "react-router-dom";

export const Gallery = (props) => {
  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="row d-flex">
          <div className="col-xs-12 col-md-6">
            <div className="about-text">
              <h2 id="gallery-title">
                {props.data ? props.data.title : "loading..."}
              </h2>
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
