import React from "react";
import { Link } from "react-router-dom";

export const Header = (props) => {
  return (
    <header id="header">
      <div className="intro">
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-8 col-md-offset-2 col-xs-12 intro-text">
                <h1 id="hero-title">
                  {props.data ? props.data.title : "Loading"}
                  <br />
                  <strong className="upp">
                    {props.data ? props.data.title2 : "Loading"}
                  </strong>
                  <br />
                  {props.data ? props.data.title3 : "Loading"}
                  <br />
                  <strong className="upp">
                    {props.data ? props.data.title4 : "Loading"}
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
