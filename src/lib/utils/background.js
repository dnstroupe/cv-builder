// CV backgrounds: solid colours or gradients, turned into CSS variables on
// #cv so templates only read `var(--cv-page-bg)`, `var(--cv-side-bg)` and
// `var(--cv-band-bg)` and print export stays template-agnostic.
//
//   --cv-page-bg  the paper itself
//   --cv-side-bg  light surfaces with body text on them (sidebar)
//   --cv-band-bg  strong surfaces with white text on them (header band,
//                 "Band" section headings)

/** Ready-made gradient pairs shown in the Style tab. */
export const GRADIENT_PRESETS = [
  { name: "Ocean", from: "#2563eb", to: "#06b6d4" },
  { name: "Sunset", from: "#f97316", to: "#db2777" },
  { name: "Aurora", from: "#059669", to: "#2563eb" },
  { name: "Grape", from: "#7c3aed", to: "#db2777" },
  { name: "Citrus", from: "#d97706", to: "#dc2626" },
  { name: "Forest", from: "#166534", to: "#65a30d" },
  { name: "Midnight", from: "#1e1b4b", to: "#4338ca" },
  { name: "Steel", from: "#334155", to: "#0f766e" },
];

const HEX = /^#[0-9a-f]{6}$/i;

/** Mix `hex` into `base` by `amount` (0 = base, 1 = hex). */
export function mix(hex, base = "#ffffff", amount = 0.1) {
  if (!HEX.test(hex)) return base;
  if (!HEX.test(base)) base = "#ffffff";
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(base.slice(1), 16);
  return (
    "#" +
    [16, 8, 0]
      .map((s) => Math.round(((b >> s) & 255) + (((a >> s) & 255) - ((b >> s) & 255)) * amount))
      .map((c) => c.toString(16).padStart(2, "0"))
      .join("")
  );
}

const ANGLES = { vertical: "180deg", horizontal: "90deg", diagonal: "135deg" };

// How much of the gradient colours show through on the light surfaces.
const STRENGTH = {
  subtle: { page: 0.06, side: 0.14 },
  medium: { page: 0.12, side: 0.24 },
  bold: { page: 0.22, side: 0.38 },
};

function gradient(type, a, b) {
  if (type === "radial") return `radial-gradient(130% 95% at 100% 0%, ${a}, ${b})`;
  return `linear-gradient(${ANGLES[type] || ANGLES.diagonal}, ${a}, ${b})`;
}

/**
 * The three background values for the current colours and style options.
 * @returns {{ page: string, side: string, band: string }}
 */
export function cvBackgrounds(cv, style) {
  const solid = { page: cv.bgColor, side: cv.accentColor, band: cv.headerColor };
  const type = style?.gradient;
  if (!type || type === "none") return solid;

  const from = HEX.test(cv.gradientFrom) ? cv.gradientFrom : cv.headerColor;
  const to = HEX.test(cv.gradientTo) ? cv.gradientTo : cv.headerColor;
  const s = STRENGTH[style.gradientStrength] || STRENGTH.medium;
  const area = style.gradientArea || "both";
  const onPage = area === "page" || area === "both";
  const onAccent = area === "accent" || area === "both";

  return {
    page: onPage ? gradient(type, mix(from, cv.bgColor, s.page), mix(to, cv.bgColor, s.page)) : solid.page,
    side: onAccent ? gradient(type, mix(from, "#ffffff", s.side), mix(to, "#ffffff", s.side)) : solid.side,
    band: onAccent ? gradient(type, from, to) : solid.band,
  };
}

/** CSS custom properties for #cv. */
export function backgroundVars(cv, style) {
  const bg = cvBackgrounds(cv, style);
  return `--cv-page-bg: ${bg.page}; --cv-side-bg: ${bg.side}; --cv-band-bg: ${bg.band};`;
}
