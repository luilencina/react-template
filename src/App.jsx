import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import JsonData from "./data/data.json";

import "./App.css";
import Landing from "./pages/landing/landing";
import Formsend from "./pages/formsend";
import { Navigation } from "./components/layout/navigation";
import { Contact } from "./pages/landing/sections/contact";

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ block: "start" });
    }
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem("landing-theme") === "dark"
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("landing-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <div id="rootApp">
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Navigation theme={theme} onToggleTheme={toggleTheme} />
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/inicio" element={<Landing />} />
          <Route path="/workforus" element={<Formsend />} />
        </Routes>
        <Contact data={JsonData.Contact} />
      </BrowserRouter>
    </div>
  );
};

export default App;
