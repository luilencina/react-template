import React from "react";

export const Header = ({ data, image, imagePosition = "center" }) => {
  return (
    <header id="header">
      <div
        className="intro"
        style={{
          ...(image ? { backgroundImage: `url("${image}")` } : {}),
          backgroundPosition: `${imagePosition} center`,
        }}
      >
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-8 col-md-offset-2 col-xs-12 intro-text">
                <h1 id="hero-title">
                  {data ? data.title : "Loading"}
                  <br />
                  <strong className="upp">
                    {data ? data.title2 : "Loading"}
                  </strong>
                  <br />
                  {data ? data.title3 : "Loading"}
                  <br />
                  <strong className="upp">
                    {data ? data.title4 : "Loading"}
                  </strong>
                </h1>{" "}
              </div>
              <div className="col-md-6 col-xs-12 col-md-offset-2"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
