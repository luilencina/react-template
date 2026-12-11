import React, { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import "./App.css";
import Landing from "./pages/landing/landing";
import Formsend from "./pages/formsend";
import { Navigation } from "./components/layout/navigation";
import { CustomizationPanel } from "./components/layout/customizationPanel";
import { Contact } from "./pages/landing/sections/contact";
import {
  DEFAULT_CUSTOMIZATION,
  SECTION_CATALOG,
  loadCustomization,
} from "./data/siteCustomization";

const getRgb = (hexColor) => [
  parseInt(hexColor.slice(1, 3), 16),
  parseInt(hexColor.slice(3, 5), 16),
  parseInt(hexColor.slice(5, 7), 16),
];

const toRgba = (hexColor, opacity) =>
  `rgba(${getRgb(hexColor).join(", ")}, ${opacity})`;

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
    const savedTheme = window.localStorage.getItem("landing-theme");
    return savedTheme === "light" ? "light" : "dark";
  });
  const [customization, setCustomization] = useState(loadCustomization);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizationError, setCustomizationError] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("landing-theme", theme);
  }, [theme]);

  useEffect(() => {
    const rootStyle = document.documentElement.style;
    const palette = customization.colors[theme];

    rootStyle.setProperty("--primary-color", palette.primary);
    rootStyle.setProperty("--primary-text", palette.secondary);
    rootStyle.setProperty("--features-icon-background", palette.icon);
    rootStyle.setProperty("--page-background", palette.pageBackground);
    rootStyle.setProperty("--background-color", palette.sectionBackground);
    rootStyle.setProperty(
      "--background-linear-color",
      toRgba(palette.heroOverlay, palette.heroOverlayOpacity),
    );
    rootStyle.setProperty(
      "--background-overlay",
      toRgba(palette.featuresOverlay, palette.featuresOverlayOpacity),
    );
    rootStyle.setProperty("--background-gallery", palette.galleryBackground);
    rootStyle.setProperty("--background-contact", palette.contactBackground);
    rootStyle.setProperty("--menu-header-color", palette.menuBackground);
    rootStyle.setProperty("--menu-header-text", palette.menuText);
    rootStyle.setProperty("--btn-color", palette.buttonBackground);
    rootStyle.setProperty("--btn-hover", palette.buttonHover);
    rootStyle.setProperty("--btn-text", palette.buttonText);
    rootStyle.setProperty("--error-color", palette.errorColor);
    rootStyle.setProperty("--white-color", palette.whiteColor);
    rootStyle.setProperty("--white-background", palette.whiteBackground);
    rootStyle.setProperty("--surface-color", palette.surface);
    rootStyle.setProperty("--surface-muted", palette.surfaceMuted);
    rootStyle.setProperty("--surface-border", palette.surfaceBorder);
    rootStyle.setProperty("--paragraph-color", palette.bodyText);
    rootStyle.setProperty("--section-text", palette.sectionText);
    rootStyle.setProperty(
      "--section-muted",
      toRgba(palette.sectionText, 0.75),
    );
    rootStyle.setProperty(
      "--section-divider",
      toRgba(palette.sectionText, 0.2),
    );
    rootStyle.setProperty("--gallery-text", palette.galleryText);
    rootStyle.setProperty("--on-dark", palette.onDark);
    rootStyle.setProperty("--on-dark-muted", toRgba(palette.onDark, 0.75));
    rootStyle.setProperty("--on-dark-divider", toRgba(palette.onDark, 0.3));
  }, [customization.colors, theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "site-customization",
        JSON.stringify(customization),
      );
      setCustomizationError("");
    } catch (error) {
      console.error("Não foi possível salvar a personalização.", error);
      setCustomizationError(
        "Não foi possível salvar. Remova algumas imagens ou use arquivos menores.",
      );
    }
  }, [customization]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  const updateCustomization = (property, value) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      [property]: value,
    }));
  };

  const updateColor = (colorName, colorValue) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      colors: {
        ...currentCustomization.colors,
        [theme]: {
          ...currentCustomization.colors[theme],
          [colorName]: colorValue,
        },
      },
    }));
  };

  const updateImage = (imageName, image) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      images: {
        ...currentCustomization.images,
        [imageName]: image,
      },
    }));
  };

  const updateSection = (sectionType, updates) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      sections: currentCustomization.sections.map((section) =>
        section.type === sectionType ? { ...section, ...updates } : section,
      ),
    }));
  };

  const moveSection = (sectionType, direction) => {
    setCustomization((currentCustomization) => {
      const currentIndex = currentCustomization.sections.findIndex(
        (section) => section.type === sectionType,
      );
      const nextIndex = currentIndex + direction;
      if (
        currentIndex < 0 ||
        nextIndex < 0 ||
        nextIndex >= currentCustomization.sections.length
      ) {
        return currentCustomization;
      }

      const sections = [...currentCustomization.sections];
      [sections[currentIndex], sections[nextIndex]] = [
        sections[nextIndex],
        sections[currentIndex],
      ];
      return { ...currentCustomization, sections };
    });
  };

  const addSection = (sectionType) => {
    const definition = SECTION_CATALOG.find(
      (section) => section.type === sectionType,
    );
    if (!definition) return;

    setCustomization((currentCustomization) => {
      if (
        currentCustomization.sections.some(
          (section) => section.type === sectionType,
        )
      ) {
        return currentCustomization;
      }

      return {
        ...currentCustomization,
        sections: [
          ...currentCustomization.sections,
          {
            type: definition.type,
            visible: true,
            imagePosition: definition.defaultImagePosition,
          },
        ],
      };
    });
  };

  const removeSection = (sectionType) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      sections: currentCustomization.sections.filter(
        (section) => section.type !== sectionType,
      ),
    }));
  };

  const updateBackgroundPosition = (imageName, position) => {
    setCustomization((currentCustomization) => ({
      ...currentCustomization,
      imagePositions: {
        ...currentCustomization.imagePositions,
        [imageName]: position,
      },
    }));
  };

  const closeCustomizer = useCallback(() => setCustomizerOpen(false), []);

  return (
    <div id="rootApp">
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Navigation
          theme={theme}
          onToggleTheme={toggleTheme}
          brandName={customization.brandName}
          brandLogo={customization.logo}
          sections={customization.sections}
          menuLabels={customization.content.Navigation}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
        <ScrollToHash />
        <Routes>
          <Route
            path="/"
            element={<Landing customization={customization} />}
          />
          <Route
            path="/inicio"
            element={<Landing customization={customization} />}
          />
          <Route
            path="/workforus"
            element={<Formsend data={customization.content.Form} />}
          />
        </Routes>
        <Contact
          data={customization.content.Contact}
          footer={customization.content.Footer}
        />
        <CustomizationPanel
          open={customizerOpen}
          onClose={closeCustomizer}
          customization={customization}
          theme={theme}
          colorPalette={customization.colors[theme]}
          onContentChange={(path, value) =>
            setCustomization((currentCustomization) => {
              const content = { ...currentCustomization.content };
              let current = content;

              path.slice(0, -1).forEach((key) => {
                current[key] = Array.isArray(current[key])
                  ? [...current[key]]
                  : { ...current[key] };
                current = current[key];
              });
              current[path[path.length - 1]] = value;

              return { ...currentCustomization, content };
            })
          }
          onSectionToggle={(sectionType, visible) =>
            updateSection(sectionType, { visible })
          }
          onSectionMove={moveSection}
          onSectionRemove={removeSection}
          onSectionAdd={addSection}
          onSectionPositionChange={(sectionType, imagePosition) =>
            updateSection(sectionType, { imagePosition })
          }
          onBackgroundPositionChange={updateBackgroundPosition}
          onBrandChange={(brandName) =>
            updateCustomization("brandName", brandName)
          }
          onColorChange={updateColor}
          onOverlayOpacityChange={updateColor}
          onLogoChange={(logo) => updateCustomization("logo", logo)}
          onImageChange={updateImage}
          onReset={() => setCustomization(DEFAULT_CUSTOMIZATION)}
          saveError={customizationError}
        />
      </BrowserRouter>
    </div>
  );
};

export default App;
