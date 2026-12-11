import React from "react";

import { Header } from "./sections/header";
import { About } from "./sections/about";
import { Services } from "./sections/services";
import { Features } from "./sections/features";
import { Team } from "./sections/Team";
import { Gallery } from "./sections/gallery";

import JsonData from "../../data/data.json";

const Landing = () => (
  <main>
    <Header data={JsonData.Header} />
    <About data={JsonData.About} />
    <Services data={JsonData.Services} />
    <Features data={JsonData.Features} />
    <Team data={JsonData.Team} />
    <Gallery data={JsonData.Gallery} />
  </main>
);

export default Landing;
