import JsonData from "./data.json";

export const DEFAULT_COLORS = {
  light: {
    primary: "#7c3aed",
    secondary: "#5b21b6",
    icon: "#8b5cf6",
    pageBackground: "#f7f5fb",
    sectionBackground: "#ffffff",
    heroOverlay: "#160b29",
    heroOverlayOpacity: 0.82,
    featuresOverlay: "#100b1a",
    featuresOverlayOpacity: 0.82,
    galleryBackground: "#f0e9fc",
    contactBackground: "#171020",
    menuBackground: "#fbfaff",
    menuText: "#241d30",
    buttonBackground: "#7c3aed",
    buttonHover: "#662dce",
    buttonText: "#ffffff",
    errorColor: "#cc0033",
    whiteColor: "#ffffff",
    whiteBackground: "#fbfaff",
    surface: "#ffffff",
    surfaceMuted: "#f2eef8",
    surfaceBorder: "#e5dff0",
    bodyText: "#514b59",
    sectionText: "#272330",
    galleryText: "#332344",
    onDark: "#ffffff",
  },
  dark: {
    primary: "#a855f7",
    secondary: "#d8b4fe",
    icon: "#8b5cf6",
    pageBackground: "#0d0b12",
    sectionBackground: "#13111a",
    heroOverlay: "#120b21",
    heroOverlayOpacity: 0.72,
    featuresOverlay: "#100b1a",
    featuresOverlayOpacity: 0.78,
    galleryBackground: "#171322",
    contactBackground: "#09080d",
    menuBackground: "#0d0b12",
    menuText: "#f4eeff",
    buttonBackground: "#8b5cf6",
    buttonHover: "#a879ff",
    buttonText: "#ffffff",
    errorColor: "#ff8a8a",
    whiteColor: "#f9f7ff",
    whiteBackground: "#211c2b",
    surface: "#14111b",
    surfaceMuted: "#1b1725",
    surfaceBorder: "#332b42",
    bodyText: "#d6d0de",
    sectionText: "#f6f1ff",
    galleryText: "#f6f1ff",
    onDark: "#f6f1ff",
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
  Header: {
    ...JsonData.Header,
    title: "Tecnologia que",
    title2: "impulsiona",
    title3: "ideias e",
    title4: "negócios.",
    eyebrow: "ESTRATÉGIA • DESIGN • TECNOLOGIA",
    subtitle:
      "Criamos experiências digitais que aproximam marcas e pessoas — com estratégia, design e tecnologia trabalhando juntos.",
    ctaLabel: "Vamos conversar",
    secondaryCta: "Conheça o que fazemos",
  },
  Navigation: {
    home: "Início",
    about: "Sobre nós",
    services: "Serviços",
    contact: "Contato",
  },
  About: {
    ...JsonData.About,
    title: "Ideias fortes merecem experiências à altura.",
    paragraph:
      "Transformamos desafios em experiências digitais claras, úteis e preparadas para acompanhar o crescimento do seu negócio.",
    whyTitle: "Um parceiro para construir o próximo passo",
    Why: ["Estratégia alinhada ao negócio", "Design pensado para pessoas"],
    Why2: ["Tecnologia confiável", "Evolução contínua"],
  },
  Services: {
    ...JsonData.Services,
    title: "Tudo conectado. Do primeiro insight à próxima versão.",
    eyebrow: "O QUE FAZEMOS",
    line: [
      {
        icon: "fa fa-lightbulb-o",
        name: "Estratégia digital",
        text: "Direção clara para transformar objetivos de negócio em experiências que fazem sentido.",
      },
      {
        icon: "fa fa-paint-brush",
        name: "Design de produto",
        text: "Interfaces cuidadosas, acessíveis e simples de usar em qualquer tela.",
      },
      {
        icon: "fa fa-code",
        name: "Desenvolvimento web",
        text: "Sites e produtos digitais rápidos, responsivos e prontos para evoluir.",
      },
    ],
    line2: [
      {
        icon: "fa fa-bar-chart",
        name: "Dados e otimização",
        text: "Aprendizado contínuo para melhorar a experiência e apoiar decisões melhores.",
      },
      {
        icon: "fa fa-cogs",
        name: "Automação inteligente",
        text: "Processos conectados para reduzir tarefas manuais e ganhar tempo.",
      },
    ],
  },
  Team: {
    ...JsonData.Team,
    title: "Um time próximo, curioso e comprometido com o resultado.",
    paragraph:
      "Unimos diferentes perspectivas em cada etapa do projeto: da descoberta à entrega, sempre em parceria com você.",
  },
  Features: {
    ...JsonData.Features,
    title: "Tecnologia com intenção. Design que cria conexão.",
    subtitle:
      "Cada detalhe tem um propósito: tornar sua marca mais clara, sua experiência mais simples e seu produto mais preparado para crescer.",
  },
  Gallery: {
    ...JsonData.Gallery,
    title: "Uma boa ideia pode mudar a forma como as pessoas veem sua marca.",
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
