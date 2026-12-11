import React, { useEffect, useRef, useState } from "react";
import {
  FiChevronDown,
  FiChevronUp,
  FiEye,
  FiEyeOff,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { Button } from "../ui/button";
import { SECTION_CATALOG } from "../../data/siteCustomization";

const MAX_IMAGE_SIZE = 200 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const IMAGE_FIELDS = [
  { key: "hero", label: "Capa do início" },
  { key: "about", label: "Imagem sobre nós" },
  { key: "features", label: "Imagem dos diferenciais" },
  { key: "team", label: "Imagem da equipe" },
  { key: "gallery", label: "Imagem da galeria" },
];

const COLOR_GROUPS = [
  {
    label: "Marca e destaques",
    fields: [
      { key: "primary", label: "Cor primária" },
      { key: "secondary", label: "Cor secundária" },
      { key: "icon", label: "Ícones e destaques" },
    ],
  },
  {
    label: "Fundos e superfícies",
    fields: [
      { key: "pageBackground", label: "Fundo da página" },
      { key: "sectionBackground", label: "Fundo das seções" },
      { key: "galleryBackground", label: "Fundo da galeria" },
      { key: "contactBackground", label: "Fundo do contato e rodapé" },
      { key: "menuBackground", label: "Fundo do menu" },
      { key: "surface", label: "Fundo de cartões e formulários" },
      { key: "surfaceMuted", label: "Fundo secundário" },
      { key: "surfaceBorder", label: "Bordas" },
      { key: "whiteColor", label: "Branco de alto contraste" },
      { key: "whiteBackground", label: "Superfície branca" },
    ],
  },
  {
    label: "Textos",
    fields: [
      { key: "bodyText", label: "Texto principal" },
      { key: "sectionText", label: "Texto das seções" },
      { key: "galleryText", label: "Texto da galeria" },
      { key: "menuText", label: "Texto do menu" },
      { key: "onDark", label: "Texto sobre fundos escuros" },
    ],
  },
  {
    label: "Botões",
    fields: [
      { key: "buttonBackground", label: "Fundo do botão" },
      { key: "buttonHover", label: "Fundo do botão ao passar o mouse" },
      { key: "buttonText", label: "Texto do botão" },
      { key: "errorColor", label: "Mensagens de erro" },
    ],
  },
  {
    label: "Camadas sobre imagens",
    fields: [
      { key: "heroOverlay", label: "Cor sobre a imagem do início" },
      { key: "featuresOverlay", label: "Cor sobre a imagem dos diferenciais" },
    ],
    opacityFields: [
      { key: "heroOverlayOpacity", label: "Opacidade do início" },
      {
        key: "featuresOverlayOpacity",
        label: "Opacidade dos diferenciais",
      },
    ],
  },
];

const FIELD_LABELS = {
  Header: "Início",
  About: "Sobre nós",
  Services: "Serviços",
  Features: "Diferenciais",
  Team: "Equipe",
  Gallery: "Galeria",
  Contact: "Contato e rodapé",
  Footer: "Créditos",
  Form: "Formulário",
  Navigation: "Menu",
  title: "Título",
  title2: "Linha 2 do título",
  title3: "Linha 3 do título",
  title4: "Linha 4 do título",
  paragraph: "Texto principal",
  whyTitle: "Título da lista",
  Why: "Motivos para escolher — coluna 1",
  Why2: "Motivos para escolher — coluna 2",
  line: "Serviços — primeira linha",
  line2: "Serviços — segunda linha",
  icon: "Ícone (classe CSS)",
  name: "Nome",
  text: "Descrição",
  line1: "Dados da empresa",
  address: "Endereço",
  cnpj: "CNPJ",
  cep: "CEP",
  city: "Cidade",
  about: "Links sobre a empresa",
  products: "Links de soluções",
  lgpd: "Links e políticas",
  link1: "Destino do link 1",
  link2: "Destino do link 2",
  link3: "Destino do link 3",
  link4: "Destino do link 4",
  link5: "Destino do link 5",
  title1: "Título 1",
  title5: "Título 5",
  companyTitle: "Título da empresa",
  aboutTitle: "Título da coluna sobre",
  productsTitle: "Título da coluna de soluções",
  informationTitle: "Título da coluna de informações",
  contactTitle: "Título da coluna de contato",
  cnpjLabel: "Rótulo de CNPJ",
  cepLabel: "Rótulo de CEP",
  namePlaceholder: "Campo de nome",
  messagePlaceholder: "Campo de mensagem",
  submitLabel: "Texto do botão de envio",
  facebook: "Facebook (URL)",
  whatsapp: "WhatsApp (URL)",
  linkedin: "LinkedIn (URL)",
  insatgram: "Instagram (URL)",
  email: "E-mail",
  copyright: "Texto do rodapé",
  home: "Início",
  services: "Serviços",
  contact: "Contato",
};

const getFieldLabel = (key, path = []) => {
  const isContactLinkTitle =
    path[0] === "Contact" && /^title[1-5]$/.test(key);
  if (isContactLinkTitle) return `Texto do link ${key.slice(-1)}`;

  if (path[0] === "Header" && /^title[2-4]$/.test(key)) {
    return `Linha ${key.slice(-1)} do título`;
  }

  return (
    FIELD_LABELS[key] ||
    key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())
  );
};

function EditableContentField({ value, path, label, onChange }) {
  const fieldId = `customizer-copy-${path.join("-")}`;

  if (typeof value === "string") {
    const key = path[path.length - 1];
    const multiline =
      value.length > 100 || ["paragraph", "text", "copyright"].includes(key);

    return (
      <div className="customizer-copy-field">
        <label htmlFor={fieldId}>{label}</label>
        {multiline ? (
          <textarea
            id={fieldId}
            className="form-control"
            rows="3"
            value={value}
            onChange={(event) => onChange(path, event.target.value)}
          />
        ) : (
          <input
            id={fieldId}
            className="form-control"
            type="text"
            value={value}
            onChange={(event) => onChange(path, event.target.value)}
          />
        )}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <details className="customizer-content-group">
        <summary>{label}</summary>
        <div>
          {value.map((item, index) => (
            <EditableContentField
              key={index}
              value={item}
              path={[...path, index]}
              label={`Item ${index + 1}`}
              onChange={onChange}
            />
          ))}
        </div>
      </details>
    );
  }

  if (value && typeof value === "object") {
    return (
      <details className="customizer-content-group">
        <summary>{label}</summary>
        <div>
          {Object.entries(value).map(([key, childValue]) => (
            <EditableContentField
              key={key}
              value={childValue}
              path={[...path, key]}
              label={getFieldLabel(key, path)}
              onChange={onChange}
            />
          ))}
        </div>
      </details>
    );
  }

  return null;
}

export const CustomizationPanel = ({
  open,
  onClose,
  customization,
  theme,
  colorPalette,
  onBrandChange,
  onColorChange,
  onOverlayOpacityChange,
  onLogoChange,
  onImageChange,
  onBackgroundPositionChange,
  onSectionToggle,
  onSectionMove,
  onSectionRemove,
  onSectionAdd,
  onSectionPositionChange,
  onContentChange,
  onReset,
  saveError,
}) => {
  const headingRef = useRef(null);
  const [imageError, setImageError] = useState("");
  const [newSectionType, setNewSectionType] = useState("");

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    setImageError("");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    headingRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleImageUpload = (event, updateImage) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setImageError("Use uma imagem PNG, JPG, WEBP ou GIF.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Cada imagem deve ter no máximo 200 KB.");
      return;
    }

    setImageError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setImageError("Não foi possível carregar essa imagem.");
        return;
      }

      updateImage(reader.result);
    };
    reader.onerror = () => {
      setImageError("Não foi possível ler o arquivo selecionado.");
    };
    reader.readAsDataURL(file);
  };

  const configuredSections = customization.sections || [];
  const availableSections = SECTION_CATALOG.filter(
    ({ type }) => !configuredSections.some((section) => section.type === type),
  );

  const handleAddSection = () => {
    if (!newSectionType) return;
    onSectionAdd(newSectionType);
    setNewSectionType("");
  };

  return (
    <div className="customizer-layer">
      <Button
        type="button"
        variant="ghost"
        className="customizer-backdrop"
        onClick={onClose}
        aria-label="Fechar painel de personalização"
      />
      <aside
        className="customizer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customizer-title"
      >
        <div className="customizer-header">
          <div>
            <p className="customizer-eyebrow">Editor do template</p>
            <h2 id="customizer-title" ref={headingRef} tabIndex="-1">
              Personalizar site
            </h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="customizer-close"
            icon={<FiX />}
            iconOnly
            onClick={onClose}
            aria-label="Fechar personalização"
          />
        </div>

        <div className="customizer-content">
          <details className="customizer-section">
            <summary id="brand-section">Identidade</summary>
            <label htmlFor="customizer-brand">Nome da marca</label>
            <input
              id="customizer-brand"
              className="form-control"
              type="text"
              maxLength="50"
              value={customization.brandName}
              onChange={(event) => onBrandChange(event.target.value)}
              placeholder="Ex.: Minha empresa"
            />

            <label htmlFor="customizer-logo">Logo (opcional)</label>
            <input
              id="customizer-logo"
              className="form-control customizer-file-input"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(event) => handleImageUpload(event, onLogoChange)}
            />
            {customization.logo && (
              <img
                className="customizer-logo-preview"
                src={customization.logo}
                alt={`Prévia do logo de ${customization.brandName || "Sua marca"}`}
              />
            )}
          </details>

          <details className="customizer-section">
            <summary id="color-section">
              Paleta do tema {theme === "dark" ? "escuro" : "claro"}
            </summary>
            <p className="customizer-help">
              Cada tema tem sua própria paleta. Alterne claro/escuro na barra
              superior para editar o outro tema.
            </p>
            {COLOR_GROUPS.map(({ label, fields, opacityFields }) => (
              <details className="customizer-content-group" key={label}>
                <summary>{label}</summary>
                <div>
                  {fields.map(({ key, label: colorLabel }) => (
                    <div className="customizer-color-setting" key={key}>
                      <label htmlFor={`customizer-color-${key}`}>
                        {colorLabel}
                      </label>
                      <div className="customizer-color-control">
                        <input
                          id={`customizer-color-${key}`}
                          type="color"
                          value={colorPalette[key]}
                          onChange={(event) =>
                            onColorChange(key, event.target.value)
                          }
                        />
                        <code>{colorPalette[key]}</code>
                      </div>
                    </div>
                  ))}
                  {opacityFields &&
                    opacityFields.map(({ key, label: opacityLabel }) => (
                      <div className="customizer-opacity-control" key={key}>
                        <label htmlFor={`customizer-${key}`}>
                          {opacityLabel}
                          <span>{Math.round(colorPalette[key] * 100)}%</span>
                        </label>
                        <input
                          id={`customizer-${key}`}
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={colorPalette[key]}
                          onChange={(event) =>
                            onOverlayOpacityChange(
                              key,
                              Number(event.target.value),
                            )
                          }
                        />
                      </div>
                    ))}
                </div>
              </details>
            ))}
          </details>

          <details className="customizer-section">
            <summary id="images-section">Imagens</summary>
            <p className="customizer-help">
              PNG, JPG, WEBP ou GIF, com até 200 KB por imagem.
            </p>
            {IMAGE_FIELDS.map(({ key, label }) => (
              <div className="customizer-image-field" key={key}>
                <label htmlFor={`customizer-${key}`}>{label}</label>
                <input
                  id={`customizer-${key}`}
                  className="form-control customizer-file-input"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={(event) =>
                    handleImageUpload(event, (image) => onImageChange(key, image))
                  }
                />
                <img
                  className="customizer-image-preview"
                  src={customization.images[key]}
                  alt={`Prévia: ${label.toLowerCase()}`}
                />
                {key === "hero" && (
                  <div className="customizer-image-position">
                    <label htmlFor={`customizer-${key}-position`}>
                      Enquadramento
                    </label>
                    <select
                      id={`customizer-${key}-position`}
                      className="form-control"
                      value={customization.imagePositions.hero}
                      onChange={(event) =>
                        onBackgroundPositionChange(key, event.target.value)
                      }
                    >
                      <option value="left">Esquerda</option>
                      <option value="center">Centro</option>
                      <option value="right">Direita</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
            {imageError && (
              <p className="customizer-error" role="alert">
                {imageError}
              </p>
            )}
          </details>

          <details className="customizer-section">
            <summary>Textos do site</summary>
            <p className="customizer-help">
              Abra cada grupo para editar títulos, descrições, contatos e links.
            </p>
            {Object.entries(customization.content).map(([key, value]) => (
              <EditableContentField
                key={key}
                value={value}
                path={[key]}
                label={getFieldLabel(key)}
                onChange={onContentChange}
              />
            ))}
          </details>

          <details className="customizer-section">
            <summary id="sections-section">Seções da página</summary>
            <p className="customizer-help">
              Reordene, oculte ou remova blocos. O início e o rodapé permanecem
              fixos.
            </p>
            <ol className="customizer-section-list">
              {configuredSections.map((section, index) => {
                const definition = SECTION_CATALOG.find(
                  ({ type }) => type === section.type,
                );
                if (!definition) return null;

                return (
                  <li
                    className={`customizer-layout-item${
                      section.visible ? "" : " is-hidden"
                    }`}
                    key={section.type}
                  >
                    <div className="customizer-layout-row">
                      <span>
                        {index + 1}. {definition.label}
                      </span>
                      <div className="customizer-layout-actions">
                        <Button
                          variant="ghost"
                          icon={<FiChevronUp />}
                          iconOnly
                          disabled={index === 0}
                          onClick={() => onSectionMove(section.type, -1)}
                          aria-label={`Mover ${definition.label} para cima`}
                        />
                        <Button
                          variant="ghost"
                          icon={<FiChevronDown />}
                          iconOnly
                          disabled={index === configuredSections.length - 1}
                          onClick={() => onSectionMove(section.type, 1)}
                          aria-label={`Mover ${definition.label} para baixo`}
                        />
                        <Button
                          variant="ghost"
                          icon={section.visible ? <FiEye /> : <FiEyeOff />}
                          iconOnly
                          onClick={() =>
                            onSectionToggle(section.type, !section.visible)
                          }
                          aria-label={
                            section.visible
                              ? `Ocultar ${definition.label}`
                              : `Mostrar ${definition.label}`
                          }
                          aria-pressed={section.visible}
                        />
                        <Button
                          variant="ghost"
                          icon={<FiTrash2 />}
                          iconOnly
                          onClick={() => onSectionRemove(section.type)}
                          aria-label={`Remover ${definition.label}`}
                        />
                      </div>
                    </div>
                    {definition.imageSide && (
                      <div className="customizer-image-position">
                        <label htmlFor={`position-${section.type}`}>
                          Posição da imagem
                        </label>
                        <select
                          id={`position-${section.type}`}
                          className="form-control"
                          value={section.imagePosition}
                          onChange={(event) =>
                            onSectionPositionChange(
                              section.type,
                              event.target.value,
                            )
                          }
                        >
                          <option value="left">À esquerda do texto</option>
                          <option value="right">À direita do texto</option>
                        </select>
                      </div>
                    )}
                    {definition.backgroundImage && (
                      <div className="customizer-image-position">
                        <label htmlFor={`position-${section.type}`}>
                          Enquadramento da imagem
                        </label>
                        <select
                          id={`position-${section.type}`}
                          className="form-control"
                          value={section.imagePosition}
                          onChange={(event) =>
                            onSectionPositionChange(
                              section.type,
                              event.target.value,
                            )
                          }
                        >
                          <option value="left">Esquerda</option>
                          <option value="center">Centro</option>
                          <option value="right">Direita</option>
                        </select>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            {availableSections.length > 0 ? (
              <div className="customizer-add-section">
                <label htmlFor="customizer-add-section">Adicionar bloco</label>
                <div>
                  <select
                    id="customizer-add-section"
                    className="form-control"
                    value={newSectionType}
                    onChange={(event) => setNewSectionType(event.target.value)}
                  >
                    <option value="">Escolha uma seção</option>
                    {availableSections.map(({ type, label }) => (
                      <option key={type} value={type}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <Button
                    variant="outlined"
                    icon={<FiPlus />}
                    disabled={!newSectionType}
                    onClick={handleAddSection}
                    aria-label="Adicionar seção escolhida"
                  />
                </div>
              </div>
            ) : (
              <p className="customizer-help">
                Todas as seções disponíveis já estão no layout.
              </p>
            )}
          </details>

          <p className="customizer-save-status" role="status">
            As alterações são salvas automaticamente neste navegador.
          </p>
          {saveError && (
            <p className="customizer-error" role="alert">
              {saveError}
            </p>
          )}
          <Button
            type="button"
            variant="outlined"
            fullWidth
            onClick={onReset}
          >
            Restaurar personalização padrão
          </Button>
        </div>
      </aside>
    </div>
  );
};
