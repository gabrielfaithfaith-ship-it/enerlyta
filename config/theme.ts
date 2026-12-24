// Centralised palette aligned with the PRD. Referenced via CSS variables in app/globals.css.
export const colors = {
  brandOrange: "#E87524",
  deepOrange: "#C85B16",
  softOrange: "#FFF0E5",
  paleOrange: "#FBE0CC",
  ink: "#17191C",
  slate: "#535B65",
  muted: "#7B8490",
  warmWhite: "#FCFBF9",
  white: "#FFFFFF",
  coolGrey: "#F2F4F5",
  border: "#E5E7E9",
  success: "#23845B",
  warning: "#B7791F",
  critical: "#C4483F",
  dataPalette: {
    grid: "#E87524",
    gas: "#3B7285",
    generator: "#9A6B2F",
    solar: "#4C8C5A",
    battery: "#6E6A8E",
  },
} as const;

export const typography = {
  sans: "Geist, ui-sans-serif, system-ui, -apple-system, sans-serif",
  mono: "Geist Mono, ui-monospace, SFMono-Regular, monospace",
} as const;
