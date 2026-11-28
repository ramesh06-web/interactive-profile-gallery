import type { ProfileTheme } from '../types/profile';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface HSL {
  h: number;
  s: number;
  l: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h *= 60;
  }

  return { h, s, l };
}

function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

function rgbaFromHex(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function relativeLuminance({ r, g, b }: RGB): number {
  const transform = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexToRgb(hexA));
  const lumB = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function pickReadableForeground(bgHex: string): string {
  const white = '#FFFFFF';
  const slate = '#0B1120';
  return contrastRatio(bgHex, white) >= contrastRatio(bgHex, slate) ? white : slate;
}

function ensureContrastOnLight(colorHsl: HSL, lightBgHex: string, minRatio = 4.6): HSL {
  let candidate = { ...colorHsl };
  let hex = hslToHex(candidate);
  let guard = 0;
  while (contrastRatio(hex, lightBgHex) < minRatio && candidate.l > 0.14 && guard < 30) {
    candidate.l = Math.max(0.14, candidate.l - 0.025);
    hex = hslToHex(candidate);
    guard++;
  }
  return candidate;
}

function hueDistance(h1: number, h2: number): number {
  const diff = Math.abs(h1 - h2) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function describeHue(h: number, s: number): string {
  if (s < 0.15) return 'Slate Monochrome';
  if (h < 15 || h >= 345) return 'Crimson Neon';
  if (h < 38) return 'Tangerine Ember';
  if (h < 62) return 'Golden Amber';
  if (h < 95) return 'Olive Moss';
  if (h < 155) return 'Emerald Studio';
  if (h < 198) return 'Ocean Teal';
  if (h < 232) return 'Cerulean Blue';
  if (h < 275) return 'Cobalt Indigo';
  if (h < 312) return 'Electric Violet';
  return 'Magenta Rose';
}

export function buildThemeFromColors(
  primaryHex: string,
  secondaryHex: string,
  accentHex: string,
  extractedFromPhoto: boolean
): ProfileTheme {
  const pRaw = rgbToHsl(hexToRgb(primaryHex));
  const sRaw = rgbToHsl(hexToRgb(secondaryHex));
  const aRaw = rgbToHsl(hexToRgb(accentHex));

  // Soft, luminous editorial backdrop tinted by the photo's palette
  const bgStartHex = hslToHex({
    h: pRaw.h,
    s: clamp(pRaw.s * 0.48, 0.18, 0.45),
    l: 0.965,
  });
  const bgMidHex = hslToHex({
    h: sRaw.h,
    s: clamp(sRaw.s * 0.42, 0.14, 0.42),
    l: 0.94,
  });
  const bgEndHex = hslToHex({
    h: aRaw.h,
    s: clamp(aRaw.s * 0.36, 0.12, 0.38),
    l: 0.972,
  });

  // Normalize primary so buttons, badges, and headings stay rich and WCAG-readable
  const normalizedPrimary = ensureContrastOnLight(
    {
      h: pRaw.h,
      s: clamp(pRaw.s, 0.56, 0.86),
      l: clamp(pRaw.l, 0.34, 0.48),
    },
    bgStartHex,
    4.6
  );

  const normalizedSecondary = ensureContrastOnLight(
    {
      h: sRaw.h,
      s: clamp(sRaw.s, 0.48, 0.78),
      l: clamp(sRaw.l, 0.30, 0.46),
    },
    bgStartHex,
    4.5
  );

  const normalizedAccent: HSL = {
    h: aRaw.h,
    s: clamp(aRaw.s, 0.65, 0.92),
    l: clamp(aRaw.l, 0.48, 0.60),
  };

  const primary = hslToHex(normalizedPrimary);
  const secondary = hslToHex(normalizedSecondary);
  const accent = hslToHex(normalizedAccent);

  const heading = hslToHex({
    h: normalizedPrimary.h,
    s: clamp(normalizedPrimary.s * 0.55, 0.22, 0.48),
    l: 0.14,
  });

  const text = hslToHex({
    h: normalizedPrimary.h,
    s: 0.2,
    l: 0.21,
  });

  const muted = hslToHex({
    h: normalizedPrimary.h,
    s: 0.16,
    l: 0.41,
  });

  const pillBg = hslToHex({
    h: normalizedPrimary.h,
    s: clamp(normalizedPrimary.s * 0.58, 0.25, 0.55),
    l: 0.92,
  });

  const pillText = hslToHex(
    ensureContrastOnLight(
      {
        h: normalizedPrimary.h,
        s: clamp(normalizedPrimary.s, 0.55, 0.85),
        l: 0.3,
      },
      pillBg,
      5.2
    )
  );

  return {
    primary,
    secondary,
    accent,
    onPrimary: pickReadableForeground(primary),
    bgStart: bgStartHex,
    bgMid: bgMidHex,
    bgEnd: bgEndHex,
    surface: 'rgba(255, 255, 255, 0.84)',
    surfaceElevated: 'rgba(255, 255, 255, 0.95)',
    heading,
    text,
    muted,
    border: rgbaFromHex(primary, 0.16),
    borderStrong: rgbaFromHex(primary, 0.34),
    pillBg,
    pillText,
    glowSoft: rgbaFromHex(accent, 0.22),
    glowAccent: rgbaFromHex(secondary, 0.18),
    colorName: describeHue(normalizedPrimary.h, normalizedPrimary.s),
    extractedFromPhoto,
  };
}

interface HueBin {
  weight: number;
  rSum: number;
  gSum: number;
  bSum: number;
}

/**
 * Extracts dominant primary, secondary, and accent colors from an image URL
 * using an offscreen Canvas with background-aware weighting and skin-tone dampening
 * so studio walls, lighting gels, wardrobe, and environments drive the palette.
 */
export async function extractThemeFromImage(
  imageUrl: string,
  fallbackSeeds: { primary: string; secondary: string; accent: string }
): Promise<ProfileTheme> {
  try {
    const img = await loadCorsImage(imageUrl);
    const width = 72;
    const height = 90;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    if (!ctx) {
      return buildThemeFromColors(
        fallbackSeeds.primary,
        fallbackSeeds.secondary,
        fallbackSeeds.accent,
        false
      );
    }

    ctx.drawImage(img, 0, 0, width, height);
    const { data } = ctx.getImageData(0, 0, width, height);

    const BIN_COUNT = 24; // 15 deg per hue bin
    const bins: HueBin[] = Array.from({ length: BIN_COUNT }, () => ({
      weight: 0,
      rSum: 0,
      gSum: 0,
      bSum: 0,
    }));

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const a = data[idx + 3];
        if (a < 180) continue;

        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const { h, s, l } = rgbToHsl({ r, g, b });

        // Skip near-white, near-black, and neutral gray pixels
        if (l > 0.91 || l < 0.08 || s < 0.12) continue;

        // Emphasize outer backdrop/environment pixels over central face region
        const nx = Math.abs(x / (width - 1) - 0.5) * 2;
        const ny = Math.abs(y / (height - 1) - 0.5) * 2;
        const isEdge = nx > 0.56 || ny > 0.62;
        const edgeBoost = isEdge ? 1.8 : 1.0;

        // Gentle skin-tone dampening in center region so backdrop & wardrobe lead
        const isSkinHue = h >= 12 && h <= 36 && s < 0.58 && l >= 0.32 && l <= 0.8;
        const skinFactor = !isEdge && isSkinHue ? 0.3 : 1.0;

        const chromaWeight = Math.pow(s, 1.35) * (1 - Math.abs(l - 0.5) * 0.7);
        const weight = chromaWeight * edgeBoost * skinFactor;

        if (weight <= 0.01) continue;

        const binIdx = Math.floor(((h % 360) + 360) % 360 / (360 / BIN_COUNT));
        bins[binIdx].weight += weight;
        bins[binIdx].rSum += r * weight;
        bins[binIdx].gSum += g * weight;
        bins[binIdx].bSum += b * weight;
      }
    }

    const clusters = bins
      .map((bin, idx) => {
        if (bin.weight <= 0) return null;
        const avgRgb: RGB = {
          r: bin.rSum / bin.weight,
          g: bin.gSum / bin.weight,
          b: bin.bSum / bin.weight,
        };
        const hsl = rgbToHsl(avgRgb);
        return {
          idx,
          weight: bin.weight,
          rgb: avgRgb,
          hsl,
          hex: rgbToHex(avgRgb),
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null)
      .sort((a, b) => b.weight - a.weight);

    if (clusters.length === 0) {
      return buildThemeFromColors(
        fallbackSeeds.primary,
        fallbackSeeds.secondary,
        fallbackSeeds.accent,
        false
      );
    }

    const primaryCluster = clusters[0];
    const secondaryCluster =
      clusters.find((c) => hueDistance(c.hsl.h, primaryCluster.hsl.h) >= 38) ??
      clusters.find((c) => hueDistance(c.hsl.h, primaryCluster.hsl.h) >= 20);

    const accentCluster = clusters.find(
      (c) =>
        hueDistance(c.hsl.h, primaryCluster.hsl.h) >= 28 &&
        (!secondaryCluster || hueDistance(c.hsl.h, secondaryCluster.hsl.h) >= 28) &&
        c.hsl.s >= 0.35
    );

    const primaryHex = primaryCluster.hex;
    const secondaryHex = secondaryCluster
      ? secondaryCluster.hex
      : hslToHex({
          h: (primaryCluster.hsl.h + 26) % 360,
          s: clamp(primaryCluster.hsl.s * 0.85, 0.42, 0.78),
          l: clamp(primaryCluster.hsl.l - 0.08, 0.28, 0.5),
        });

    const accentHex = accentCluster
      ? accentCluster.hex
      : hslToHex({
          h: (primaryCluster.hsl.h + 332) % 360,
          s: clamp(primaryCluster.hsl.s * 1.1, 0.65, 0.92),
          l: clamp(primaryCluster.hsl.l + 0.08, 0.46, 0.62),
        });

    return buildThemeFromColors(primaryHex, secondaryHex, accentHex, true);
  } catch {
    return buildThemeFromColors(
      fallbackSeeds.primary,
      fallbackSeeds.secondary,
      fallbackSeeds.accent,
      false
    );
  }
}

function loadCorsImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image for color extraction: ${url}`));
    img.src = url;
  });
}

export function createSvgFallbackPortrait(name: string, primaryHex: string, secondaryHex: string): string {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${primaryHex}"/>
        <stop offset="100%" stop-color="${secondaryHex}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#g)"/>
    <circle cx="400" cy="420" r="150" fill="rgba(255,255,255,0.16)"/>
    <text x="400" y="455" text-anchor="middle" font-family="system-ui, sans-serif" font-size="112" font-weight="700" fill="#ffffff">${initials}</text>
    <text x="400" y="640" text-anchor="middle" font-family="system-ui, sans-serif" font-size="32" font-weight="500" fill="rgba(255,255,255,0.85)">${name}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
