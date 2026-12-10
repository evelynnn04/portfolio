import { projectColors } from "../data/projectColors";

/**
 * Builds a full site palette from one color taken from a project's image.
 * Only the hue and saturation come from the image; every lightness is fixed,
 * so text keeps the same contrast whatever the image's color is.
 */

function hexToHsl(hex: string): [number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [Math.round(((h * 60) + 360) % 360), s];
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** CSS custom properties (set on <html>) that re-color the site for one project. */
export function projectThemeVars(projectId: string): Record<string, string> | null {
  const seed = projectColors[projectId];
  if (!seed) return null;

  const [h, rawS] = hexToHsl(seed);
  const s = clamp(rawS, 0.35, 0.8) * 100;
  const hsl = (sat: number, light: number, alpha = 1) =>
    alpha === 1 ? `hsl(${h} ${sat}% ${light}%)` : `hsl(${h} ${sat}% ${light}% / ${alpha})`;

  return {
    // Dark page around the panels
    "--color-bg-main": hsl(s * 0.75, 13),
    "--color-bg-deep": hsl(s * 0.75, 9),
    "--color-burgundy": hsl(s, 24),
    "--color-ink": hsl(s, 24),
    "--color-heading": hsl(70, 94),
    "--color-on-heading": hsl(s, 24),
    "--color-text-primary": hsl(70, 94),
    "--color-text-secondary": hsl(40, 78),
    "--color-rose": hsl(75, 84),
    "--color-rose-deep": hsl(75, 84),
    "--color-mauve": hsl(40, 58),
    "--color-accent-primary": hsl(75, 84),
    "--color-accent-secondary": hsl(40, 58),
    "--color-accent-tertiary": hsl(75, 84),

    // Light panels
    "--panel-bg-1": hsl(80, 96),
    "--panel-bg-2": hsl(70, 91),
    "--panel-bg-3": hsl(62, 87),
    "--panel-glow": hsl(70, 75, 0.35),
    "--panel-heading": hsl(s, 22),
    "--panel-text-secondary": hsl(22, 36),
    "--panel-rose": hsl(65, 78),
    "--panel-rose-deep": hsl(s, 32),
    "--panel-mauve": hsl(50, 66),

    // Buttons
    "--btn-dark-1": hsl(s, 30),
    "--btn-dark-2": hsl(s, 22),
    "--btn-light-1": hsl(80, 94),
    "--btn-light-2": hsl(65, 80),
    "--btn-circle-light": hsl(70, 84),
  };
}
