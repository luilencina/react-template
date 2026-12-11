import React from "react";

import { Header } from "./sections/header";
import { About } from "./sections/about";
import { Services } from "./sections/services";
import { Features } from "./sections/features";
import { Team } from "./sections/Team";
import { Gallery } from "./sections/gallery";

const LandingSection = ({ section, customization, content }) => {
  if (!section.visible) return null;

  switch (section.type) {
    case "about":
      return (
        <About
          data={content.About}
          image={customization.images.about}
          imagePosition={section.imagePosition}
        />
      );
    case "services":
      return <Services data={content.Services} />;
    case "features":
      return (
        <Features
          data={content.Features}
          image={customization.images.features}
          imagePosition={section.imagePosition}
        />
      );
    case "team":
      return (
        <Team
          data={content.Team}
          image={customization.images.team}
          imagePosition={section.imagePosition}
        />
      );
    case "gallery":
      return (
        <Gallery
          data={content.Gallery}
          image={customization.images.gallery}
          imagePosition={section.imagePosition}
        />
      );
    default:
      return null;
  }
};

const Landing = ({ customization }) => (
  <main>
    <Header
      data={customization.content.Header}
      image={customization.images.hero}
      imagePosition={customization.imagePositions.hero}
    />
    {customization.sections.map((section) => (
      <LandingSection
        key={section.type}
        section={section}
        customization={customization}
        content={customization.content}
      />
    ))}
  </main>
);

export default Landing;
