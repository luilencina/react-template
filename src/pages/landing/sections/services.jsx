import React from "react";

export const Services = (props) => {
  return (
    <section id="services" className="text-center" aria-labelledby="services-title">
      <div className="container">
        <div className="section-title">
          <h2 id="services-title">{props.data.title}</h2>
        </div>
        <div className="row d-flex-start">
          {props.data
            ? props.data.line.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-4 col-xs-12">
                  {" "}
                  <i className={d.icon}></i>
                  <div className="service-desc">
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
        <div className="row d-flex-start">
          {props.data
            ? props.data.line2.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-4 col-xs-12">
                  {" "}
                  <i className={d.icon}></i>
                  <div className="service-desc">
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </section>
  );
};
