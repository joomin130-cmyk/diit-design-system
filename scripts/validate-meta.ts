/**
 * meta ↔ CSS 정합성 검증 + 자동 수정 스크립트
 *
 * 각 컴포넌트의 TSX meta.sizes에 선언된 수치가
 * 해당 CSS 파일에 정확히 반영되었는지 자동 검증한다.
 *
 * 사용:
 *   pnpm validate:meta          — 검증만 (불일치 보고)
 *   pnpm validate:meta --fix    — CSS 값을 기준으로 meta 자동 수정
 */

import { readFileSync, readdirSync, existsSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const COMPONENTS_DIR = resolve(__dirname, "../src/components");
const FIX_MODE = process.argv.includes("--fix");

// ── Token → CSS variable mapping ──

const TOKEN_TO_VAR: Record<string, string> = {};
const VAR_TO_TOKEN: Record<string, string> = {};

// Load spacing tokens
const spacingCss = readFileSync(resolve(__dirname, "../src/tokens/spacing.css"), "utf-8");
for (const m of spacingCss.matchAll(/--spacing-([\w-]+):\s*(.+?);/g)) {
  TOKEN_TO_VAR[`spacing.${m[1]}`] = m[2].trim();
  VAR_TO_TOKEN[`var(--spacing-${m[1]})`] = `spacing.${m[1]}`;
}

// Load radius tokens
const radiusCss = readFileSync(resolve(__dirname, "../src/tokens/radius.css"), "utf-8");
for (const m of radiusCss.matchAll(/--radius-([\w-]+):\s*(.+?);/g)) {
  TOKEN_TO_VAR[`radius.${m[1]}`] = m[2].trim();
  VAR_TO_TOKEN[`var(--radius-${m[1]})`] = `radius.${m[1]}`;
}

// Load typography tokens (size, height)
const typoCss = readFileSync(resolve(__dirname, "../src/tokens/typography.css"), "utf-8");
for (const m of typoCss.matchAll(/--(font-[\w-]+):\s*(.+?);/g)) {
  TOKEN_TO_VAR[m[1]] = m[2].trim();
}

// Weight mapping
const WEIGHT_MAP: Record<string, string> = {
  light: "300", regular: "400", medium: "500", semibold: "600", bold: "700",
};
const WEIGHT_REVERSE: Record<string, string> = {
  "var(--font-weight-light)": "light",
  "var(--font-weight-regular)": "regular",
  "var(--font-weight-medium)": "medium",
  "var(--font-weight-semibold)": "semibold",
  "var(--font-weight-bold)": "bold",
};

// ── CSS var → token reverse mapping ──

function cssVarToToken(cssVar: string): string | null {
  return VAR_TO_TOKEN[cssVar] || null;
}

function cssVarToTypography(fontSize: string, lineHeight: string, fontWeight: string): string | null {
  // var(--font-body-sm-size) → "body.sm"
  const sizeMatch = fontSize.match(/var\(--font-(.+)-size\)/);
  if (!sizeMatch) return null;
  const role = sizeMatch[1].replace(/-/g, ".");

  const weight = WEIGHT_REVERSE[fontWeight];
  if (!weight) return null;

  return `${role}.${weight}`;
}

function pxToNumber(px: string): number | null {
  const m = px.match(/^(\d+(?:\.\d+)?)px$/);
  return m ? parseFloat(m[1]) : null;
}

// ── Parse meta from TSX ──

function extractMeta(tsxContent: string): string | null {
  const specMatch = tsxContent.match(/\/\/ ── Spec ──[\s\S]*?export const meta = ([\s\S]*?) satisfies ComponentMeta/);
  if (!specMatch) return null;
  return specMatch[1];
}

interface SizeSpec {
  typography?: string;
  minWidth?: number;
  minHeight?: number;
  padding?: { vertical: string; horizontal: string };
  radius?: string;
}

function parseSizes(metaSource: string): Record<string, SizeSpec> {
  const sizes: Record<string, SizeSpec> = {};
  const sizesMatch = metaSource.match(/sizes:\s*\{([\s\S]*?)\n  \},/);
  if (!sizesMatch) return sizes;

  const sizesBlock = sizesMatch[1];
  const sizeEntries = sizesBlock.matchAll(/(\w+):\s*\{([\s\S]*?)\n    \}/g);

  for (const entry of sizeEntries) {
    const name = entry[1];
    const body = entry[2];
    const spec: SizeSpec = {};

    const typoMatch = body.match(/typography:\s*"(.+?)"/);
    if (typoMatch) spec.typography = typoMatch[1];

    const minWMatch = body.match(/minWidth:\s*(\d+)/);
    if (minWMatch) spec.minWidth = parseInt(minWMatch[1]);

    const minHMatch = body.match(/minHeight:\s*(\d+)/);
    if (minHMatch) spec.minHeight = parseInt(minHMatch[1]);

    const padVMatch = body.match(/vertical:\s*"(.+?)"/);
    const padHMatch = body.match(/horizontal:\s*"(.+?)"/);
    if (padVMatch && padHMatch) {
      spec.padding = { vertical: padVMatch[1], horizontal: padHMatch[1] };
    }

    const radiusMatch = body.match(/radius:\s*"(.+?)"/);
    if (radiusMatch) spec.radius = radiusMatch[1];

    sizes[name] = spec;
  }

  return sizes;
}

// ── Parse CSS ──

interface CssSize {
  minWidth?: string;
  minHeight?: string;
  paddingV?: string;
  paddingH?: string;
  borderRadius?: string;
  fontSize?: string;
  lineHeight?: string;
  fontWeight?: string;
}

function parseCss(cssContent: string, prefix: string): Record<string, CssSize> {
  const sizes: Record<string, CssSize> = {};

  // Matches both root and descendant rules (`.{prefix}--{size} .{prefix}__X`).
  // 주의: 여러 블록이 같은 사이즈로 잡히면 LAST-wins로 덮어씀. 하위 요소에
  // 서로 다른 typography를 쓰는 컴포넌트(예: Input의 label vs field)는
  // 의도하지 않은 rule로 잡힐 수 있으니, label용 size modifier는 분리된
  // 클래스명(예: __label--sm)을 써서 validator 혼동을 피할 것.
  const blocks = cssContent.matchAll(
    new RegExp(`\\.${prefix}--(\\w+)[^{]*\\{([^}]+)\\}`, "g"),
  );

  for (const block of blocks) {
    const name = block[1];
    const body = block[2];

    if (!sizes[name]) sizes[name] = {};
    const css = sizes[name];

    const minW = body.match(/min-width:\s*(.+?);/);
    if (minW) css.minWidth = minW[1].trim();

    const minH = body.match(/min-height:\s*(.+?);/);
    if (minH) css.minHeight = minH[1].trim();

    const pad = body.match(/padding:\s*(.+?);/);
    if (pad) {
      const parts = pad[1].trim().split(/\s+/);
      css.paddingV = parts[0];
      css.paddingH = parts[1] || parts[0];
    }

    const br = body.match(/border-radius:\s*(.+?);/);
    if (br) css.borderRadius = br[1].trim();

    const fs = body.match(/font-size:\s*(.+?);/);
    if (fs) css.fontSize = fs[1].trim();

    const lh = body.match(/line-height:\s*(.+?);/);
    if (lh) css.lineHeight = lh[1].trim();

    const fw = body.match(/font-weight:\s*(.+?);/);
    if (fw) css.fontWeight = fw[1].trim();
  }

  const filtered: Record<string, CssSize> = {};
  for (const [name, css] of Object.entries(sizes)) {
    if (css.minHeight || css.minWidth || css.fontSize || css.paddingV) {
      filtered[name] = css;
    }
  }

  return filtered;
}

// ── Resolve meta token to expected CSS value ──

function resolveTokenToVar(token: string): string {
  return `var(--${token.replace(/\./g, "-")})`;
}

function resolveTypography(typo: string): { fontSize: string; lineHeight: string; fontWeight: string } {
  const parts = typo.split(".");
  const weight = parts.pop()!;
  const role = parts.join("-");

  return {
    fontSize: `var(--font-${role}-size)`,
    lineHeight: `var(--font-${role}-height)`,
    fontWeight: `var(--font-weight-${weight})`,
  };
}

// ── Fix helpers ──

interface FixEntry {
  sizeName: string;
  field: string;
  metaValue: string;
  cssValue: string;
}

function applyFixes(tsxPath: string, tsxContent: string, fixes: FixEntry[]): string {
  let result = tsxContent;

  for (const fix of fixes) {
    const { sizeName, field, cssValue } = fix;

    if (field === "minHeight" || field === "minWidth") {
      const num = pxToNumber(cssValue);
      if (num === null) continue;
      // Replace: minHeight: 52 → minHeight: 56
      const regex = new RegExp(
        `(${sizeName}:\\s*\\{[\\s\\S]*?)${field}:\\s*\\d+`,
        "m"
      );
      result = result.replace(regex, `$1${field}: ${num}`);
    }

    if (field === "padding-vertical") {
      const token = cssVarToToken(cssValue);
      if (!token) continue;
      const regex = new RegExp(
        `(${sizeName}:\\s*\\{[\\s\\S]*?vertical:\\s*)"[^"]+?"`,
        "m"
      );
      result = result.replace(regex, `$1"${token}"`);
    }

    if (field === "padding-horizontal") {
      const token = cssVarToToken(cssValue);
      if (!token) continue;
      const regex = new RegExp(
        `(${sizeName}:\\s*\\{[\\s\\S]*?horizontal:\\s*)"[^"]+?"`,
        "m"
      );
      result = result.replace(regex, `$1"${token}"`);
    }

    if (field === "border-radius") {
      const token = cssVarToToken(cssValue);
      if (!token) continue;
      const regex = new RegExp(
        `(${sizeName}:\\s*\\{[\\s\\S]*?radius:\\s*)"[^"]+?"`,
        "m"
      );
      result = result.replace(regex, `$1"${token}"`);
    }

    if (field === "font-size" || field === "line-height" || field === "font-weight") {
      // Typography is a combined field — collect all three from fixes
      const allTypoFixes = fixes.filter(
        (f) => f.sizeName === sizeName && (f.field === "font-size" || f.field === "line-height" || f.field === "font-weight")
      );
      if (allTypoFixes.length > 0 && field === "font-size") {
        // Only process once (on font-size)
        const fsFix = allTypoFixes.find((f) => f.field === "font-size");
        const fwFix = allTypoFixes.find((f) => f.field === "font-weight");

        const currentFs = fsFix?.cssValue || fix.cssValue;
        const currentFw = fwFix?.cssValue;

        // We need the CSS lineHeight too
        const lhFix = allTypoFixes.find((f) => f.field === "line-height");
        const currentLh = lhFix?.cssValue || "";

        if (currentFs && currentLh && currentFw) {
          const newTypo = cssVarToTypography(currentFs, currentLh, currentFw);
          if (newTypo) {
            const regex = new RegExp(
              `(${sizeName}:\\s*\\{[\\s\\S]*?typography:\\s*)"[^"]+?"`,
              "m"
            );
            result = result.replace(regex, `$1"${newTypo}"`);
          }
        }
      }
    }
  }

  return result;
}

// ── Main validation ──

let totalErrors = 0;
let totalChecks = 0;
const allFixes: Map<string, FixEntry[]> = new Map();

function check(
  component: string,
  size: string,
  field: string,
  expected: string,
  actual: string | undefined,
  tsxPath: string
): boolean {
  totalChecks++;
  if (actual === undefined) {
    console.log(`  ❌ ${size}.${field}: meta expects ${expected}, CSS has no value`);
    totalErrors++;
    return false;
  } else if (expected !== actual) {
    console.log(`  ❌ ${size}.${field}: meta expects ${expected}, CSS has ${actual}`);
    totalErrors++;

    if (FIX_MODE) {
      if (!allFixes.has(tsxPath)) allFixes.set(tsxPath, []);
      allFixes.get(tsxPath)!.push({
        sizeName: size,
        field,
        metaValue: expected,
        cssValue: actual,
      });
    }

    return false;
  }
  return true;
}

// Discover components
const componentDirs = readdirSync(COMPONENTS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const dir of componentDirs) {
  const tsxPath = resolve(COMPONENTS_DIR, dir, `${dir}.tsx`);
  const cssPath = resolve(COMPONENTS_DIR, dir, `${dir}.css`);

  if (!existsSync(tsxPath) || !existsSync(cssPath)) continue;

  const tsxContent = readFileSync(tsxPath, "utf-8");
  const cssContent = readFileSync(cssPath, "utf-8");

  const metaSource = extractMeta(tsxContent);
  if (!metaSource) continue;

  const metaSizes = parseSizes(metaSource);
  if (Object.keys(metaSizes).length === 0) continue;

  // Detect CSS class prefix from file (e.g., "dds-btn", "dds-input")
  const prefixMatch = cssContent.match(/\.(dds-[\w]+)\s*\{/);
  if (!prefixMatch) continue;
  const prefix = prefixMatch[1];

  const cssSizes = parseCss(cssContent, prefix);

  console.log(`\n── ${dir} ──`);

  for (const [sizeName, spec] of Object.entries(metaSizes)) {
    // Skip sizes that declare no checkable fields (typography/minWidth/minHeight/padding/radius)
    // Some components (StatItem, Checkbox) use prop-driven or CSS-custom-property schemas
    // that don't fit the flat validator contract — those are silently skipped.
    if (Object.keys(spec).length === 0) continue;

    const css = cssSizes[sizeName];
    if (!css) {
      console.log(`  ❌ ${sizeName}: meta defines this size but no CSS rule found for .${prefix}--${sizeName}`);
      totalErrors++;
      totalChecks++;
      continue;
    }

    if (spec.minWidth !== undefined) {
      check(dir, sizeName, "minWidth", `${spec.minWidth}px`, css.minWidth, tsxPath);
    }

    if (spec.minHeight !== undefined) {
      check(dir, sizeName, "minHeight", `${spec.minHeight}px`, css.minHeight, tsxPath);
    }

    if (spec.padding) {
      const expectedV = resolveTokenToVar(spec.padding.vertical);
      const expectedH = resolveTokenToVar(spec.padding.horizontal);
      check(dir, sizeName, "padding-vertical", expectedV, css.paddingV, tsxPath);
      check(dir, sizeName, "padding-horizontal", expectedH, css.paddingH, tsxPath);
    }

    if (spec.radius) {
      const expectedR = resolveTokenToVar(spec.radius);
      check(dir, sizeName, "border-radius", expectedR, css.borderRadius, tsxPath);
    }

    if (spec.typography) {
      const typo = resolveTypography(spec.typography);
      check(dir, sizeName, "font-size", typo.fontSize, css.fontSize, tsxPath);
      check(dir, sizeName, "line-height", typo.lineHeight, css.lineHeight, tsxPath);
      check(dir, sizeName, "font-weight", typo.fontWeight, css.fontWeight, tsxPath);
    }
  }
}

// ── Apply fixes ──

if (FIX_MODE && allFixes.size > 0) {
  console.log(`\n── Applying fixes ──`);
  for (const [tsxPath, fixes] of allFixes) {
    const original = readFileSync(tsxPath, "utf-8");
    const fixed = applyFixes(tsxPath, original, fixes);

    if (fixed !== original) {
      writeFileSync(tsxPath, fixed, "utf-8");
      const fileName = tsxPath.split("/").pop();
      console.log(`  ✏️  ${fileName}: ${fixes.length} field(s) updated`);
    }
  }
}

// ── Summary ──
console.log(`\n${"═".repeat(40)}`);
if (totalErrors === 0) {
  console.log(`✅ All ${totalChecks} checks passed — meta ↔ CSS in sync`);
} else if (FIX_MODE) {
  console.log(`✏️  ${totalErrors} mismatch(es) fixed — run again to verify`);
} else {
  console.log(`❌ ${totalErrors}/${totalChecks} checks failed — meta ↔ CSS mismatch`);
  console.log(`💡 Run "pnpm validate:meta --fix" to auto-fix`);
  process.exit(1);
}
