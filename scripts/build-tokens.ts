import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DS = resolve(__dirname, "../design-system");
const TOKENS_DIR = resolve(__dirname, "../src/tokens");

function read(path: string) {
  return JSON.parse(readFileSync(resolve(DS, path), "utf-8"));
}

// ── Color utilities ──

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");
}

function colorValue(v: { base: string; opacity: number }): string {
  if (v.opacity === 0) return "transparent";
  if (v.opacity === 1) return v.base;
  const [r, g, b] = hexToRgb(v.base);
  return `rgba(${r}, ${g}, ${b}, ${v.opacity})`;
}

// ── WCAG contrast ──

function sRGBtoLinear(c: number): number {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(r: number, g: number, b: number): number {
  return 0.2126 * sRGBtoLinear(r) + 0.7152 * sRGBtoLinear(g) + 0.0722 * sRGBtoLinear(b);
}

function contrastRatio(rgb1: [number, number, number], rgb2: [number, number, number]): number {
  const l1 = luminance(...rgb1);
  const l2 = luminance(...rgb2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// ── Palette color transforms ──

function darken(rgb: [number, number, number], amount: number): [number, number, number] {
  // mix with black: result = rgb * (1 - amount)
  return rgb.map((c) => Math.round(c * (1 - amount))) as [number, number, number];
}

function alphaOnWhite(rgb: [number, number, number], alpha: number): [number, number, number] {
  // mix with white: result = rgb * alpha + 255 * (1 - alpha)
  return rgb.map((c) => Math.round(c * alpha + 255 * (1 - alpha))) as [number, number, number];
}

// ── Shadow ──

function shadowValue(
  shadows: { offsetX: number; offsetY: number; blur: number; spread: number; color: string; opacity: number }[]
): string {
  if (!shadows || shadows.length === 0) return "none";
  return shadows
    .map((s) => {
      const [r, g, b] = hexToRgb(s.color);
      return `${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px rgba(${r}, ${g}, ${b}, ${s.opacity})`;
    })
    .join(", ");
}

function tokenName(name: string): string {
  return name.replace(/\./g, "-");
}

mkdirSync(TOKENS_DIR, { recursive: true });

// ── 1. Colors ──
const colorsLines: string[] = ["/* Auto-generated. Do not edit. */", ":root {"];
const semColors = read("semantic/colors.json");

// 1a. Palette derivatives
const palette = semColors.palette;
if (palette?.colors && palette?.interaction) {
  const rules = palette.interaction;
  const paletteReport: string[] = [];

  colorsLines.push("  /* ── Palette derivatives ── */");

  for (const [name, color] of Object.entries(palette.colors) as [string, { base: string; heavy: string }][]) {
    const base = hexToRgb(color.base);
    const heavy = hexToRgb(color.heavy);

    // fill: normal, hover, pressed
    const hoverRgb = darken(base, rules.fill.hover.amount);
    const pressedRgb = darken(base, rules.fill.pressed.amount);
    colorsLines.push(`  --color-${name}-normal: ${color.base};`);
    colorsLines.push(`  --color-${name}-hover: ${rgbToHex(...hoverRgb)};`);
    colorsLines.push(`  --color-${name}-pressed: ${rgbToHex(...pressedRgb)};`);

    // weak: bg, bg-hover, bg-pressed
    const weakBgAlpha = rules.weak.bg.amount;
    const weakHoverAlpha = rules.weak["bg-hover"].amount;
    const weakPressedAlpha = rules.weak["bg-pressed"].amount;
    const [br, bg, bb] = base;
    colorsLines.push(`  --color-${name}-weak-bg: rgba(${br}, ${bg}, ${bb}, ${weakBgAlpha});`);
    colorsLines.push(`  --color-${name}-weak-bg-hover: rgba(${br}, ${bg}, ${bb}, ${weakHoverAlpha});`);
    colorsLines.push(`  --color-${name}-weak-bg-pressed: rgba(${br}, ${bg}, ${bb}, ${weakPressedAlpha});`);

    // weak text: base color (fill과 동일). AA 미달 허용, 시각적 일관성 우선
    const worstBg = alphaOnWhite(base, weakPressedAlpha);
    const cr = contrastRatio(base, worstBg);
    const aaStatus = cr >= 4.5 ? "AA ✓" : `${cr.toFixed(2)}:1 — AA 미달, 시각적 일관성 우선`;
    colorsLines.push(`  --color-${name}-weak-text: ${color.base};`);

    paletteReport.push(
      `  ${name.padEnd(10)} ${color.base} → hover ${rgbToHex(...hoverRgb)} | pressed ${rgbToHex(...pressedRgb)}` +
      `\n${"".padEnd(13)}weak-bg ${weakBgAlpha}→${weakHoverAlpha}→${weakPressedAlpha} | text ${color.base} (${aaStatus})`
    );
  }

  // 1b. Palette aliases (backward compatibility)
  if (palette.aliases) {
    colorsLines.push("");
    colorsLines.push("  /* ── Palette aliases (backward compat) ── */");
    for (const [aliasName, target] of Object.entries(palette.aliases) as [string, string][]) {
      if (aliasName === "description") continue;
      colorsLines.push(`  --color-${tokenName(aliasName)}: var(--color-${target});`);
    }
  }

  console.log("✓ palette derivatives:");
  paletteReport.forEach((l) => console.log(l));
}

// 1c. Semantic tokens (non-palette groups)
const skipGroups = new Set(["palette"]);
for (const [groupName, group] of Object.entries(semColors) as [string, { tokens?: Array<{ name: string; value: { base: string; opacity: number } }>; description?: string }][]) {
  if (skipGroups.has(groupName)) continue;
  if (!group.tokens) continue;
  colorsLines.push("");
  colorsLines.push(`  /* ── ${groupName} ── */`);
  for (const token of group.tokens) {
    colorsLines.push(`  --color-${tokenName(token.name)}: ${colorValue(token.value)};`);
  }
}
colorsLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "colors.css"), colorsLines.join("\n") + "\n");

// ── 2. Spacing ──
const spacing = read("semantic/spacing.json");
const spacingLines = ["/* Auto-generated. Do not edit. */", ":root {"];
for (const token of spacing.tokens) {
  spacingLines.push(`  --spacing-${tokenName(token.name).replace("spacing-", "")}: ${token.value}px;`);
}
spacingLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "spacing.css"), spacingLines.join("\n") + "\n");

// ── 3. Radius ──
const radius = read("semantic/radius.json");
const radiusLines = ["/* Auto-generated. Do not edit. */", ":root {"];
for (const token of radius.tokens) {
  radiusLines.push(`  --radius-${tokenName(token.name).replace("radius-", "")}: ${token.value}px;`);
}
radiusLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "radius.css"), radiusLines.join("\n") + "\n");

// ── 4. Elevation ──
const elevation = read("semantic/elevation.json");
const elevationLines = ["/* Auto-generated. Do not edit. */", ":root {"];
for (const token of elevation.tokens) {
  elevationLines.push(`  --elevation-${tokenName(token.name).replace("elevation-", "")}: ${shadowValue(token.value.shadows)};`);
}
elevationLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "elevation.css"), elevationLines.join("\n") + "\n");

// ── 5. Border ──
const border = read("semantic/border.json");
const borderLines = ["/* Auto-generated. Do not edit. */", ":root {"];
for (const token of border.tokens) {
  borderLines.push(`  --border-${tokenName(token.name).replace("border-", "")}: ${token.value.width}px;`);
}
borderLines.push("");
borderLines.push("  /* ── Focus ring (semantic aliases) ── */");
borderLines.push("  /* 모든 인터랙티브 컴포넌트의 :focus-visible 스타일은 이 3개 변수를 쓴다 */");
borderLines.push("  --focus-ring-color: var(--color-primary-normal);");
borderLines.push("  --focus-ring-width: var(--border-medium);");
borderLines.push("  --focus-ring-offset: var(--spacing-2);");
borderLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "border.css"), borderLines.join("\n") + "\n");

// ── 6. Typography ──
const typography = read("semantic/typography.json");
const typoLines = ["/* Auto-generated. Do not edit. */", ":root {"];
typoLines.push(`  --font-family: '${typography.fontFamily} Variable', '${typography.fontFamily}', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;`);
typoLines.push("");
typoLines.push("  /* Font Weights */");
typoLines.push("  --font-weight-light: 300;");
typoLines.push("  --font-weight-regular: 400;");
typoLines.push("  --font-weight-medium: 500;");
typoLines.push("  --font-weight-semibold: 600;");
typoLines.push("  --font-weight-bold: 700;");
typoLines.push("");
for (const [roleName, role] of Object.entries(typography.roles) as [string, { tokens: Record<string, { value: { fontSize: number; lineHeight: number; fontWeight: number; rem?: { fontSize: number; lineHeight: number } } }> }][]) {
  const defaultToken = Object.values(role.tokens)[1]; // regular
  const v = defaultToken.value;
  const r = v.rem || { fontSize: +(v.fontSize / 16).toFixed(4), lineHeight: +(v.lineHeight / 16).toFixed(4) };
  const cssName = tokenName(roleName);
  typoLines.push(`  /* ${roleName} (${v.fontSize}px / ${v.lineHeight}px) */`);
  typoLines.push(`  --font-${cssName}-size: ${r.fontSize}rem;`);
  typoLines.push(`  --font-${cssName}-height: ${r.lineHeight}rem;`);
}
typoLines.push("}");
writeFileSync(resolve(TOKENS_DIR, "typography.css"), typoLines.join("\n") + "\n");

// ── 7. index.css ──
writeFileSync(resolve(TOKENS_DIR, "index.css"), [
  "/* Auto-generated. Do not edit. */",
  '@import "./colors.css";',
  '@import "./spacing.css";',
  '@import "./radius.css";',
  '@import "./elevation.css";',
  '@import "./border.css";',
  '@import "./typography.css";',
  '@import "./motion.css";',
].join("\n") + "\n");

// ── 8. generated.ts ──
const tsLines: string[] = ["/* Auto-generated. Do not edit. */", ""];
tsLines.push("export const typography = {");
for (const [roleName, role] of Object.entries(typography.roles) as [string, { defaultWeight: string; tokens: Record<string, { name: string; value: { fontSize: number; lineHeight: number; fontWeight: number } }> }][]) {
  tsLines.push(`  "${roleName}": {`);
  for (const [weight, token] of Object.entries(role.tokens)) {
    tsLines.push(`    "${weight}": { fontSize: ${token.value.fontSize}, lineHeight: ${token.value.lineHeight}, fontWeight: ${token.value.fontWeight} },`);
  }
  tsLines.push(`    defaultWeight: "${role.defaultWeight}",`);
  tsLines.push("  },");
}
tsLines.push("} as const;");
writeFileSync(resolve(TOKENS_DIR, "generated.ts"), tsLines.join("\n") + "\n");

// ── 9. Motion ──
const motion = read("semantic/motion.json");
const motionLines = ["/* Auto-generated. Do not edit. */", ":root {"];

// Duration
motionLines.push("  /* ── Duration ── */");
for (const token of motion.duration.tokens) {
  motionLines.push(`  --motion-duration-${token.name}: ${token.value}ms;`);
}

// Easing
motionLines.push("");
motionLines.push("  /* ── Easing ── */");
for (const token of motion.easing.tokens) {
  motionLines.push(`  --motion-easing-${token.name}: ${token.value};`);
}

// Scale
motionLines.push("");
motionLines.push("  /* ── Scale ── */");
for (const token of motion.scale.tokens) {
  motionLines.push(`  --motion-scale-${token.name}: ${token.value};`);
}

motionLines.push("}");

// prefers-reduced-motion
motionLines.push("");
motionLines.push("@media (prefers-reduced-motion: reduce) {");
motionLines.push("  :root {");
for (const token of motion.duration.tokens) {
  if (token.value > 0) {
    motionLines.push(`    --motion-duration-${token.name}: 0ms;`);
  }
}
for (const token of motion.scale.tokens) {
  motionLines.push(`    --motion-scale-${token.name}: 1;`);
}
motionLines.push("  }");
motionLines.push("}");

writeFileSync(resolve(TOKENS_DIR, "motion.css"), motionLines.join("\n") + "\n");

console.log("✓ src/tokens/ generated (7 CSS + index.css + generated.ts)");
