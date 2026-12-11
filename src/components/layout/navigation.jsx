import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiMoon, FiSun, FiSliders } from "react-icons/fi";
import { Button } from "../ui/button";

const LINKS = [
  { to: "/inicio#header", label: "Início", labelKey: "home" },
  {
    to: "/inicio#about",
    label: "Sobre nós",
    labelKey: "about",
    section: "about",
  },
  {
    to: "/inicio#services",
    label: "Serviços",
    labelKey: "services",
    section: "services",
  },
  { to: "/inicio#contact", label: "Contato", labelKey: "contact" },
];

const noCaps = { textTransform: "none" };

const useIsDesktop = (breakpoint = 768) => {
  const query = `(min-width: ${breakpoint}px)`;
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
};

export const Navigation = ({
  theme,
  onToggleTheme,
  brandName,
  brandLogo,
  sections = [],
  menuLabels = {},
  onOpenCustomizer,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const isDark = theme === "dark";
  const isDesktop = useIsDesktop();
  const visibleSections = new Set(
    sections
      .filter((section) => section.visible)
      .map((section) => section.type),
  );
  const navigationLinks = LINKS.filter(
    ({ section }) => !section || visibleSections.has(section),
  );

  const wrapStyle = {
    width: "100%",
    maxWidth: 1170,
    margin: "0 auto",
    padding: "0 15px",
    ...(isDesktop && {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }),
  };

  const brandStyle = {
    ...noCaps,
    ...(isDesktop && { marginLeft: -15 }),
  };

  const collapseStyle = isDesktop
    ? { padding: 0, flex: "0 0 auto" }
    : undefined;

  const listStyle = isDesktop
    ? {
        display: "flex",
        alignItems: "center",
        gap: 25,
        margin: 0,
        float: "none",
      }
    : undefined;

  return (
    <nav id="menu" className="navbar navbar-default navbar-fixed-top">
      <div style={wrapStyle}>
        <div
          className="navbar-header"
          style={isDesktop ? { float: "none" } : undefined}
        >
          <Button
            variant="ghost"
            className="navbar-toggle hidden-sm hidden-md hidden-lg"
            icon={menuOpen ? <FiX /> : <FiMenu />}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Alternar navegação"
            aria-controls="bs-example-navbar-collapse-1"
            aria-expanded={menuOpen}
          />
          <Link
            className="navbar-brand page-scroll"
            to="/inicio#header"
            onClick={closeMenu}
            style={brandStyle}
          >
            {brandLogo ? (
              <img
                className="navbar-brand-logo"
                src={brandLogo}
                alt={brandName || "Sua marca"}
              />
            ) : (
              brandName || "Sua marca"
            )}
          </Link>
        </div>

        <div
          className={`collapse navbar-collapse${menuOpen ? " in" : ""}`}
          id="bs-example-navbar-collapse-1"
          style={collapseStyle}
        >
          <ul className="nav navbar-nav ul-limited" style={listStyle}>
            {navigationLinks.map(({ to, label, labelKey }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="page-scroll"
                  onClick={closeMenu}
                  style={noCaps}
                >
                  {menuLabels[labelKey] || label}
                </Link>
              </li>
            ))}
            <li>
              <Button
                variant="outlined"
                icon={isDark ? <FiSun /> : <FiMoon />}
                onClick={onToggleTheme}
                aria-pressed={isDark}
                aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
                title={isDark ? "Tema claro" : "Tema escuro"}
              />
            </li>
            <li>
              <Button
                variant="outlined"
                icon={<FiSliders />}
                onClick={onOpenCustomizer}
                aria-label="Personalizar site"
                title="Personalizar site"
              />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
