import JsonData from "./data.json";

export const DEFAULT_COLORS = {
  light: {
    primary: "#3fa7b8",
    secondary: "#0f5c6e",
    icon: "#0f8b8d",
    pageBackground: "#ffffff",
    sectionBackground: "#f4f6f7",
    heroOverlay: "#0f5c6e",
    heroOverlayOpacity: 0.55,
    featuresOverlay: "#0f5c6e",
    featuresOverlayOpacity: 0.65,
    galleryBackground: "#d6eef2",
    contactBackground: "#3f4a4f",
    menuBackground: "#ffffff",
    menuText: "#3f4a4f",
    buttonBackground: "#0f5c6e",
    buttonHover: "#1b7a8f",
    buttonText: "#ffffff",
    errorColor: "#cc0033",
    whiteColor: "#ffffff",
    whiteBackground: "#ffffff",
    surface: "#ffffff",
    surfaceMuted: "#f3f6f7",
    surfaceBorder: "#dbe2e4",
    bodyText: "#454545",
    sectionText: "#333333",
    galleryText: "#0c3a45",
    onDark: "#ffffff",
  },
  dark: {
    primary: "#3fa7b8",
    secondary: "#5cc4d6",
    icon: "#0f8b8d",
    pageBackground: "#121618",
    sectionBackground: "#1c2225",
    heroOverlay: "#0a2830",
    heroOverlayOpacity: 0.6,
    featuresOverlay: "#0a2830",
    featuresOverlayOpacity: 0.7,
    galleryBackground: "#17404a",
    contactBackground: "#0e1213",
    menuBackground: "#101517",
    menuText: "#f5f5f5",
    buttonBackground: "#5cc4d6",
    buttonHover: "#3fa7b8",
    buttonText: "#07252c",
    errorColor: "#ff8a8a",
    whiteColor: "#ffffff",
    whiteBackground: "#252c2f",
    surface: "#1a2023",
    surfaceMuted: "#222a2d",
    surfaceBorder: "#3d484c",
    bodyText: "#ededed",
    sectionText: "#f2f2f2",
    galleryText: "#f5f5f5",
    onDark: "#ffffff",
  },
};

export const SECTION_CATALOG = [
  {
    type: "about",
    label: "Sobre nós",
    defaultImagePosition: "right",
    imageSide: true,
  },
  { type: "services", label: "Serviços" },
  {
    type: "features",
    label: "Diferenciais",
    defaultImagePosition: "center",
    backgroundImage: true,
  },
  {
    type: "team",
    label: "Equipe",
    defaultImagePosition: "left",
    imageSide: true,
  },
  {
    type: "gallery",
    label: "Galeria",
    defaultImagePosition: "right",
    imageSide: true,
  },
];

export const DEFAULT_SITE_CONTENT = {
  ...JsonData,
  Navigation: {
    home: "Início",
    about: "Sobre nós",
    services: "Serviços",
    contact: "Contato",
  },
  About: {
    ...JsonData.About,
    title: "Sobre nós",
    whyTitle: "Por que nos escolher?",
  },
  Services: {
    ...JsonData.Services,
    title: "Nossos serviços",
  },
  Team: {
    ...JsonData.Team,
    title: "Lorem ipsum",
  },
  Contact: {
    ...JsonData.Contact,
    companyTitle: "Sua empresa",
    aboutTitle: "Quem Somos",
    productsTitle: "Soluções",
    informationTitle: "Informações",
    contactTitle: "Fale com a gente",
    cnpjLabel: "CNPJ",
    cepLabel: "CEP",
  },
  Form: {
    namePlaceholder: "Seu nome",
    messagePlaceholder: "Sua mensagem",
    submitLabel: "Enviar mensagem",
  },
  Footer: {
    copyright: "© Lorem ipsum dolor sit amet.",
  },
};

export const DEFAULT_CUSTOMIZATION = {
  brandName: "Sua marca",
  logo: "",
  colors: DEFAULT_COLORS,
  content: DEFAULT_SITE_CONTENT,
  images: {
    hero: "img/bout.jpg",
    about: "img/bout.jpg",
    features: "img/2148634770.jpg",
    team: "img/2148634770.jpg",
    gallery: "img/bout.jpg",
  },
  imagePositions: {
    hero: "center",
  },
  sections: SECTION_CATALOG.map((section) => ({
    type: section.type,
    visible: true,
    imagePosition: section.defaultImagePosition,
  })),
};

const isRecord = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const mergeDefaults = (defaults, saved) => {
  if (Array.isArray(defaults)) {
    return defaults.map((value, index) =>
      mergeDefaults(value, Array.isArray(saved) ? saved[index] : undefined),
    );
  }

  if (isRecord(defaults)) {
    const savedValues = isRecord(saved) ? saved : {};
    return Object.keys(defaults).reduce(
      (result, key) => ({
        ...result,
        [key]: mergeDefaults(defaults[key], savedValues[key]),
      }),
      {},
    );
  }

  return typeof saved === typeof defaults ? saved : defaults;
};

const isHexColor = (value) =>
  typeof value === "string" && /^#[\da-f]{6}$/i.test(value);

const getSectionPosition = (section, position) => {
  if (section.imageSide && ["left", "right"].includes(position)) {
    return position;
  }

  if (section.backgroundImage && ["left", "center", "right"].includes(position)) {
    return position;
  }

  return section.defaultImagePosition;
};

export const loadCustomization = () => {
  try {
    const saved = window.localStorage.getItem("site-customization");
    if (!saved) return DEFAULT_CUSTOMIZATION;

    const value = JSON.parse(saved);
    if (!isRecord(value)) {
      throw new Error("Personalização salva em formato inválido.");
    }

    const savedImages = isRecord(value.images) ? value.images : {};
    const content = mergeDefaults(DEFAULT_SITE_CONTENT, value.content);
    const savedPalettes = isRecord(value.colors) ? value.colors : {};
    const colors = Object.keys(DEFAULT_COLORS).reduce(
      (palettes, themeName) => {
        const defaults = DEFAULT_COLORS[themeName];
        const savedPalette = isRecord(savedPalettes[themeName])
          ? savedPalettes[themeName]
          : {};
        const palette = mergeDefaults(defaults, savedPalette);

        Object.keys(defaults).forEach((key) => {
          if (key.endsWith("Opacity")) {
            palette[key] = Number.isFinite(palette[key])
              ? Math.max(0, Math.min(1, palette[key]))
              : defaults[key];
          } else if (!isHexColor(palette[key])) {
            palette[key] = defaults[key];
          }
        });

        if (!isRecord(value.colors) && isHexColor(value.primaryColor)) {
          palette.primary = value.primaryColor;
        }

        return { ...palettes, [themeName]: palette };
      },
      {},
    );
    const savedPositions = isRecord(value.imagePositions)
      ? value.imagePositions
      : {};
    const savedSections = Array.isArray(value.sections)
      ? value.sections
      : DEFAULT_CUSTOMIZATION.sections;
    const sectionTypes = new Set();
    const sections = savedSections.reduce((result, savedSection) => {
      if (!isRecord(savedSection)) return result;

      const definition = SECTION_CATALOG.find(
        (section) => section.type === savedSection.type,
      );
      if (!definition || sectionTypes.has(definition.type)) return result;

      sectionTypes.add(definition.type);
      result.push({
        type: definition.type,
        visible: savedSection.visible !== false,
        imagePosition: getSectionPosition(
          definition,
          savedSection.imagePosition,
        ),
      });
      return result;
    }, []);

    return {
      content,
      colors,
      brandName:
        typeof value.brandName === "string"
          ? value.brandName
          : DEFAULT_CUSTOMIZATION.brandName,
      logo: typeof value.logo === "string" ? value.logo : "",
      images: Object.keys(DEFAULT_CUSTOMIZATION.images).reduce(
        (images, key) => ({
          ...images,
          [key]:
            typeof savedImages[key] === "string"
              ? savedImages[key]
              : DEFAULT_CUSTOMIZATION.images[key],
        }),
        {},
      ),
      imagePositions: {
        hero: ["left", "center", "right"].includes(savedPositions.hero)
          ? savedPositions.hero
          : DEFAULT_CUSTOMIZATION.imagePositions.hero,
      },
      sections,
    };
  } catch (error) {
    console.error("Não foi possível carregar a personalização salva.", error);
    return DEFAULT_CUSTOMIZATION;
  }
};
