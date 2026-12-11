import React from "react";

export const Gallery = (props) => {
  const imageIsLeft = props.imagePosition === "left";

  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className={`row d-flex${imageIsLeft ? " image-position-reversed" : ""}`}>
          <div className="col-xs-12 col-md-6">
            <div className="about-text">
              <h2 id="gallery-title">
                {props.data ? props.data.title : "loading..."}
              </h2>
            </div>
          </div>
          <div className="col-xs-12 col-md-6">
            {" "}
            <img
              src={props.image || "img/bout.jpg"}
              className="img-responsive"
              alt=""
            />{" "}
          </div>
        </div>
      </div>
    </section>
  );
};
