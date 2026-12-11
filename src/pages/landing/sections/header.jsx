import React from "react";
import { FiArrowRight, FiArrowUpRight, FiCheck, FiLayers } from "react-icons/fi";
import { Button } from "../../../components/ui/button";

const scrollToContact = () => {
  const contact = document.getElementById("contact");
  if (contact) {
    contact.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

export const Header = ({ data, image, imagePosition = "center" }) => (
  <header id="header" className="tech-hero">
    <div className="tech-hero-grid" aria-hidden="true" />
    <div className="container tech-hero-container">
      <div className="row tech-hero-row">
        <div className="col-xs-12 col-md-6 tech-hero-copy">
          <p className="tech-eyebrow">
            <span className="tech-eyebrow-dot" />
            {data.eyebrow}
          </p>
          <h1 id="hero-title">
            <span>{data.title}</span>
            <span className="tech-gradient-text">{data.title2}</span>
            <span>
              {data.title3} <span className="tech-gradient-text">{data.title4}</span>
            </span>
          </h1>
          <p className="tech-hero-description">{data.subtitle}</p>
          <div className="tech-hero-actions">
            <Button
              className="tech-hero-cta"
              icon={<FiArrowUpRight />}
              iconPosition="right"
              onClick={scrollToContact}
            >
              {data.ctaLabel}
            </Button>
            <a className="tech-hero-secondary" href="#services">
              {data.secondaryCta}
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="tech-hero-benefits">
            <span>
              <FiCheck aria-hidden="true" />
              Estratégia
            </span>
            <span>
              <FiCheck aria-hidden="true" />
              Design
            </span>
            <span>
              <FiCheck aria-hidden="true" />
              Tecnologia
            </span>
          </div>
        </div>

        <div className="col-xs-12 col-md-6">
          <div
            className="tech-hero-visual"
            aria-hidden="true"
            style={{
              ...(image
                ? {
                    backgroundImage: `linear-gradient(145deg, var(--background-linear-color), rgba(10, 8, 17, 0.64)), url("${image}")`,
                  }
                : {}),
              backgroundPosition: `${imagePosition} center`,
            }}
          >
            <div className="tech-hero-glass-card">
              <div className="tech-hero-card-top">
                <span className="tech-hero-card-mark">
                  <FiLayers />
                </span>
                <span className="tech-hero-card-status">
                  <span />
                  Em evolução
                </span>
              </div>
              <p className="tech-hero-card-label">Experiência digital</p>
              <h2>Do conceito à conexão.</h2>
              <div className="tech-hero-card-preview">
                <div className="tech-hero-preview-orb" />
              </div>
              <div className="tech-hero-card-bottom">
                <span>ESTRATÉGIA</span>
                <span>DESIGN</span>
                <span>TECNOLOGIA</span>
              </div>
            </div>
            <div className="tech-hero-float-card tech-hero-float-top">
              <span className="tech-float-icon">
                <FiArrowUpRight />
              </span>
              <span>
                <strong>Feito para crescer</strong>
                <small>Uma ideia de cada vez</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="tech-hero-trust">
        <span>CRIAMOS O PRÓXIMO</span>
        <div>
          <span>Produtos digitais</span>
          <span>Experiências web</span>
          <span>Marcas memoráveis</span>
          <span>Negócios conectados</span>
        </div>
      </div>
    </div>
  </header>
);
