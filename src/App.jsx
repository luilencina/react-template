import React, { useState, useEffect } from "react";
import { Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import JsonData from "./data/data.json";

import "./App.css";
import Landing from "./components/landing";
import Formsend from "./components/formsend";
import { Navigation } from "./components/navigation";
import { Contact } from "./components/contact";


const App = () => {

  const [landingPageData, setLandingPageData] = useState({});
  useEffect(() => {
    setLandingPageData(JsonData);
  }, []);

  return (
    <div id="rootApp">
    <BrowserRouter>
        <Navigation />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/workforus" element={<Formsend />} />
      </Routes>
       <Contact data={landingPageData.Contact}/>
    </BrowserRouter>
    </div>
  );
};

export default App;
