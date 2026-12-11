import React, { forwardRef } from "react";

const SIZE = { xs: "btn-xs", sm: "btn-sm", md: "", lg: "btn-lg" };
const PAD = { xs: 4, sm: 6, md: 8, lg: 12 };

const VARIANT_STYLE = {
  filled: {
    background: "var(--btn-color)",
    borderColor: "var(--btn-color)",
    color: "var(--btn-text)",
  },
  outlined: {
    background: "transparent",
    borderColor: "var(--primary-text)",
    color: "var(--primary-text)",
  },
  ghost: {
    background: "transparent",
    borderColor: "transparent",
    color: "var(--primary-text)",
  },
};

export const Button = forwardRef(function Button(
  {
    variant = "filled", // "filled" | "outlined" | "ghost"
    color = "primary", // default | primary | success | info | warning | danger
    size = "md",
    icon = null,
    iconPosition = "left",
    iconOnly,
    loading = false,
    fullWidth = false,
    disabled = false,
    className = "",
    style,
    type = "button",
    children,
    rounded = true,
    ...props
  },
  ref,
) {
  const isIconOnly = iconOnly ?? (Boolean(icon) && !children);

  const variantClass = {
    filled: `btn-${color}`,
    outlined: "btn-default",
    ghost: "btn-link",
  }[variant];

  const layout = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    textTransform: "none",
    ...VARIANT_STYLE[variant],
    ...(isIconOnly && {
      padding: PAD[size],
      lineHeight: 1,
      aspectRatio: "1 / 1",
    }),
    ...(rounded && { borderRadius: 9999 }),
    ...(fullWidth && { width: "100%" }),
    ...style,
  };

  const iconEl = icon ? (
    <span
      style={{ display: "inline-flex", fontSize: "1.2em" }}
      aria-hidden="true"
    >
      {icon}
    </span>
  ) : null;

  return (
    <button
      ref={ref}
      type={type}
      className={["btn rounded", variantClass, SIZE[size], className]
        .filter(Boolean)
        .join(" ")}
      style={layout}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {iconPosition === "left" && iconEl}
      {!isIconOnly && children}
      {iconPosition === "right" && iconEl}
    </button>
  );
});
