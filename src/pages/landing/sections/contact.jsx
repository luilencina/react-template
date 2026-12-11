import React from "react";
import { Link } from "react-router-dom";

export const Contact = ({ data, footer }) => {
  
  return (
    <footer>
      <div id="contact">
        <div className="container">
          <div className="col-md-12">
            <div className="row">
              <div className="section-title">
              </div>
              <div className="row">
                <div className="col-md-3 col-xs-12">
                <h5>{data ? data.companyTitle : "Sua empresa"}</h5>
                <div className="contact-item">
                  <p>
                    {" "}
                    {data ? data.cnpjLabel : "CNPJ"}{" "}
                    {data ? data.line1.cnpj : "loading"}{" "}
                  </p>
                </div>
                <div className="contact-item">
                  <p>{data ? data.line1.address : "loading"}{" "}</p>
                </div>
                <div className="contact-item">
                  <p>
                    {data ? data.cepLabel : "CEP"}{" "}
                    {data ? data.line1.cep : "loading"}{" "}
                  </p>
                </div>
                <div className="contact-item">
                  <p>{data ? data.line1.city : "loading"}{" "} </p>
                </div>
                </div>

                <div className="col-md-2 col-xs-12">
                  <h5>{data ? data.aboutTitle : "Quem Somos"}</h5>
                  <div className="contact-item">
                    <a href={data ? data.about.link1 : '/'}> {data ? data.about.title1 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <Link to={data ? data.about.link2 : '/'}> {data ? data.about.title2 : "loading"} </Link>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.about.link3 : '/'}> {data ? data.about.title3 : "loading"} </a>
                  </div>
                </div>

                <div className="col-md-2 col-xs-12">
                  <h5>{data ? data.productsTitle : "Soluções"}</h5>
                  <div className="contact-item">
                    <a href={data ? data.products.link1 : '/'}> {data ? data.products.title1 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.products.link2 : '/'}> {data ? data.products.title2 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.products.link3 : '/'}> {data ? data.products.title3 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.products.link4 : '/'}> {data ? data.products.title4 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.products.link5 : '/'}> {data ? data.products.title5 : "loading"} </a>
                  </div>
                </div>

                <div className="col-md-2 col-xs-12">
                  <h5>{data ? data.informationTitle : "Informações"}</h5>
                  <div className="contact-item">
                    <a href={data ? data.lgpd.link1 : '/'}> {data ? data.lgpd.title1 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.lgpd.link2 : '/'}> {data ? data.lgpd.title2 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.lgpd.link3 : '/'}> {data ? data.lgpd.title3 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.lgpd.link4 : '/'}> {data ? data.lgpd.title4 : "loading"} </a>
                  </div>
                  <div className="contact-item">
                  <a href={data ? data.lgpd.link5 : '/'}> {data ? data.lgpd.title5 : "loading"} </a>
                  </div>
                </div>

                <div className="col-md-3 col-xs-12">
                  <h5>{data ? data.contactTitle : "Fale com a gente"}</h5>
                  <div className="contact-item">
                    <p>
                      <i className="fa fa-envelope"> </i>{data ? data.email : "loading"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="row">
                  <div className="social">
                    <ul>
                      <li>
                        <a href={data ? data.facebook : "/"}>
                          <i className="fa fa-facebook"></i>
                        </a>
                      </li>
                      <li>
                        <a href={data ? data.linkedin : "/"}>
                          <i className="fa fa-linkedin"></i>
                        </a>
                      </li>
                      <li>
                        <a href={data ? data.insatgram : "/"}>
                          <i className="fa fa-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a href={data ? data.whatsapp : "/"}>
                          <i className="fa fa-whatsapp"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div id="footer">
        <div className="container text-center">
          <p>{footer ? footer.copyright : "© Lorem ipsum dolor sit amet."}</p>
        </div>
      </div>
    </footer>
  );
};
