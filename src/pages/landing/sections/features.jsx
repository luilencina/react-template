import React from "react";

export const Features = ({ data, image, imagePosition = "center" }) => {
  return (
    <section
      style={{ paddingBottom: 0, paddingTop: 0 }}
      id="features"
      aria-labelledby="features-title"
    >
      <div
        className="intro2"
        style={{
          ...(image ? { backgroundImage: `url("${image}")` } : {}),
          backgroundPosition: `${imagePosition} center`,
        }}
      >
        <div className="overlay">
          <div
            className="container py-5"
            style={{ paddingTop: "10%", paddingBottom: "10%" }}
          >
            <div className="row">
              <div className="col-md-6 col-md-offset-2 col-xs-12 intro2-text">
                <h2 id="features-title">{data ? data.title : "Loading"}</h2>
                <p></p>{" "}
              </div>
              <div className="col-md-6 col-xs-12 col-md-offset-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
