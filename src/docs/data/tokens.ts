import rawColorsJson from "../../../design-system/raw/colors.json";
import semanticColorsJson from "../../../design-system/semantic/colors.json";
import semanticTypographyJson from "../../../design-system/semantic/typography.json";
import semanticSpacingJson from "../../../design-system/semantic/spacing.json";
import semanticRadiusJson from "../../../design-system/semantic/radius.json";
import semanticElevationJson from "../../../design-system/semantic/elevation.json";
import semanticBorderJson from "../../../design-system/semantic/border.json";
import constraintsJson from "../../../design-system/constraints/rules.json";

export const RAW_COLORS = rawColorsJson as Record<string, Record<string, string>>;
export const SEMANTIC_COLORS = semanticColorsJson as Record<string, any>;
export const SEMANTIC_TYPOGRAPHY = semanticTypographyJson as any;
export const SEMANTIC_SPACING = semanticSpacingJson as any;
export const SEMANTIC_RADIUS = semanticRadiusJson as any;
export const SEMANTIC_ELEVATION = semanticElevationJson as any;
export const SEMANTIC_BORDER = semanticBorderJson as any;
export const CONSTRAINTS = constraintsJson as any;
