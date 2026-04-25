import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { COMPONENTS, slug } from "./data/components";
import { RAW_COLORS, SEMANTIC_COLORS, SEMANTIC_TYPOGRAPHY, SEMANTIC_SPACING, SEMANTIC_RADIUS, SEMANTIC_ELEVATION, SEMANTIC_BORDER, CONSTRAINTS, } from "./data/tokens";
import { Button, IconButton, Input, InputClearable, InputPassword, Menu, Badge, BadgeGroup, Checkbox, Card, StatItem, SegmentedControl, SectionHeader, SectionMessage, FilterButton, DatePicker } from "@dds/components";
import { Pencil, Copy, Trash2, Ban, ChevronDown, Settings, ExternalLink } from "lucide-react";
// --- Helpers ---
function hexToRgb(hex) {
    if (!hex || hex === "transparent")
        return "0,0,0";
    hex = hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `${r},${g},${b}`;
}
function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
// --- Nav structure ---
const NAV = [
    { section: "Overview", items: [{ id: "overview", label: "Overview" }] },
    {
        section: "Foundation",
        items: [
            { id: "colors", label: "Colors" },
            { id: "typography", label: "Typography" },
            { id: "spacing", label: "Spacing" },
            { id: "radius", label: "Radius" },
            { id: "elevation", label: "Elevation" },
            { id: "border", label: "Border" },
        ],
    },
    {
        section: "Components",
        items: COMPONENTS.map((c) => ({ id: slug(c.name), label: c.name })),
    },
    {
        section: "Constraints",
        items: [{ id: "constraints", label: "Rules Engine" }],
    },
];
// --- Token table helper ---
function TokenTable({ obj }) {
    const rows = [];
    function walk(o, prefix) {
        for (const [k, v] of Object.entries(o)) {
            if (typeof v === "string") {
                rows.push([prefix ? `${prefix}.${k}` : k, v]);
            }
            else if (typeof v === "number") {
                rows.push([prefix ? `${prefix}.${k}` : k, String(v)]);
            }
            else if (typeof v === "object" && v !== null && !Array.isArray(v)) {
                const val = v;
                if (val.base || val.width || val.fontSize) {
                    rows.push([prefix ? `${prefix}.${k}` : k, JSON.stringify(v)]);
                }
                else {
                    walk(v, prefix ? `${prefix}.${k}` : k);
                }
            }
        }
    }
    walk(obj, "");
    if (rows.length === 0)
        return null;
    return (_jsxs("table", { className: "token-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Property" }), _jsx("th", { children: "Token / Value" })] }) }), _jsx("tbody", { children: rows.map(([k, v], i) => (_jsxs("tr", { children: [_jsx("td", { children: k }), _jsx("td", { children: _jsx("span", { className: "token-name", children: v }) })] }, i))) })] }));
}
// --- Anatomy tree ---
function AnatomyTree({ obj, depth = 0 }) {
    return (_jsx(_Fragment, { children: Object.entries(obj).map(([k, v]) => {
            if (typeof v === "object" && v !== null && !Array.isArray(v)) {
                return (_jsxs("span", { children: [_jsx("span", { className: "indent", style: { paddingLeft: depth * 20 }, children: _jsx("span", { className: "key", children: k }) }), _jsx(AnatomyTree, { obj: v, depth: depth + 1 })] }, k));
            }
            return (_jsxs("span", { className: "indent", style: { paddingLeft: depth * 20 }, children: [_jsxs("span", { className: "key", children: [k, ":"] }), " ", _jsx("span", { className: "val", children: JSON.stringify(v) })] }, k));
        }) }));
}
// --- Pages ---
function OverviewPage() {
    const compCount = COMPONENTS.length;
    const colorCount = Object.values(RAW_COLORS).reduce((a, p) => a + Object.keys(p).length, 0);
    const tokenCount = Object.values(SEMANTIC_COLORS).reduce((a, cat) => {
        if (cat.tokens)
            return a + cat.tokens.length;
        return a;
    }, 0);
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "diit Design System" }), _jsx("p", { className: "page-desc", children: "\uC758\uB3C4(intent) \uC6B0\uC120 \uB514\uC790\uC778\uC2DC\uC2A4\uD15C. \uAC12\uBCF4\uB2E4 \uC5ED\uD560\uC774 \uBA3C\uC800, \uC5ED\uD560\uC5D0\uC11C \uC81C\uC57D\uC744 \uB3C4\uCD9C\uD558\uACE0, \uC81C\uC57D\uC744 \uD1B5\uACFC\uD558\uB294 \uAC12\uB9CC \uC0AC\uC6A9\uD55C\uB2E4." })] }), _jsxs("div", { className: "overview-grid", children: [_jsxs("div", { className: "overview-card", children: [_jsx("h3", { children: "Raw Colors" }), _jsx("div", { className: "value", children: colorCount })] }), _jsxs("div", { className: "overview-card", children: [_jsx("h3", { children: "Semantic Color Tokens" }), _jsx("div", { className: "value", children: tokenCount })] }), _jsxs("div", { className: "overview-card", children: [_jsx("h3", { children: "Typography Roles" }), _jsxs("div", { className: "value", children: [Object.keys(SEMANTIC_TYPOGRAPHY.roles).length, " x 5 weights"] })] }), _jsxs("div", { className: "overview-card", children: [_jsx("h3", { children: "Components" }), _jsx("div", { className: "value", children: compCount })] })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Token Structure" }), _jsxs("div", { className: "anatomy-tree", children: [_jsx("span", { className: "key", children: "{" }), _jsx("br", {}), _jsxs("span", { className: "indent", style: { paddingLeft: 20 }, children: [_jsx("span", { className: "key", children: "\"value\"" }), ": ", _jsx("span", { className: "val", children: "\"#0090FF\"" }), ","] }), _jsxs("span", { className: "indent", style: { paddingLeft: 20 }, children: [_jsx("span", { className: "key", children: "\"role\"" }), ": ", _jsx("span", { className: "val", children: "\"action.primary\"" }), ","] }), _jsxs("span", { className: "indent", style: { paddingLeft: 20 }, children: [_jsx("span", { className: "key", children: "\"rationale\"" }), ": ", _jsx("span", { className: "val", children: "\"high-weight CTA, Blue \uACC4\uC5F4 \uBE0C\uB79C\uB4DC \uCEEC\uB7EC\"" }), ","] }), _jsxs("span", { className: "indent", style: { paddingLeft: 20 }, children: [_jsx("span", { className: "key", children: "\"constraints\"" }), ": ", "{ ... }", ","] }), _jsxs("span", { className: "indent", style: { paddingLeft: 20 }, children: [_jsx("span", { className: "key", children: "\"palette_source\"" }), ": ", _jsx("span", { className: "val", children: "\"blue-8\"" })] }), _jsx("span", { className: "key", children: "}" })] })] })] }));
}
function ColorsPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Colors" }), _jsx("p", { className: "page-desc", children: "11\uAC1C \uD314\uB808\uD2B8 x 12\uC2A4\uD15D \uC6D0\uBCF8 \uCEEC\uB7EC\uC640 \uC758\uB3C4 \uAE30\uBC18 \uC2DC\uBA58\uD2F1 \uD1A0\uD070" })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Raw Palette" }), Object.entries(RAW_COLORS).map(([name, steps]) => (_jsxs("div", { className: "palette-row", children: [_jsx("div", { className: "palette-name", children: name }), _jsx("div", { className: "palette-grid", children: Object.entries(steps).map(([step, hex]) => (_jsx("div", { className: "palette-cell", style: { background: hex }, title: `${name}-${step}: ${hex}` }, step))) }), _jsx("div", { className: "palette-grid", children: Object.keys(steps).map((s) => (_jsx("div", { className: "palette-label", children: s }, s))) })] }, name)))] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Semantic Tokens" }), Object.entries(SEMANTIC_COLORS).map(([category, data]) => {
                        if (!data.tokens)
                            return null;
                        return (_jsxs("div", { className: "subsection", children: [_jsx("h4", { className: "subsection-title", children: capitalize(category) }), _jsxs("table", { className: "token-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Token" }), _jsx("th", { children: "Value" }), _jsx("th", { children: "Rationale" })] }) }), _jsx("tbody", { children: data.tokens.map((t) => {
                                                const color = t.value.base;
                                                const opacity = t.value.opacity;
                                                const bg = opacity < 1 ? `rgba(${hexToRgb(color)},${opacity})` : color;
                                                return (_jsxs("tr", { children: [_jsx("td", { children: _jsx("span", { className: "token-name", children: t.name }) }), _jsx("td", { children: _jsxs("div", { className: "swatch-row", children: [_jsx("span", { className: "swatch", style: { background: bg } }), _jsxs("span", { className: "token-value", children: [color, " ", opacity < 1 ? `@ ${Math.round(opacity * 100)}%` : ""] })] }) }), _jsx("td", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: t.rationale || "" })] }, t.name));
                                            }) })] })] }, category));
                    })] })] }));
}
function TypographyPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Typography" }), _jsx("p", { className: "page-desc", children: "Pretendard \u00B7 10 \uC5ED\uD560 x 5 weight = 50\uAC1C \uC2DC\uBA58\uD2F1 \uD1A0\uD070" })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Roles" }), Object.entries(SEMANTIC_TYPOGRAPHY.roles).map(([role, data]) => {
                        const dt = data.tokens[data.defaultWeight];
                        const v = dt.value;
                        return (_jsxs("div", { className: "typo-preview", children: [_jsxs("div", { style: { fontSize: v.fontSize, lineHeight: `${v.lineHeight}px`, fontWeight: v.fontWeight }, children: [role, " \u2014 \uB2E4\uB78C\uC950 \uD5CC \uCCC7\uBC14\uD034\uC5D0 \uD0C0\uACE0\uD30C"] }), _jsxs("div", { className: "typo-meta", children: [v.fontSize, "px / ", v.lineHeight, "px \u00B7 ", data.defaultWeight, " (", v.fontWeight, ") \u00B7 ", dt.rationale || ""] })] }, role));
                    })] })] }));
}
function SpacingPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Spacing" }), _jsx("p", { className: "page-desc", children: "4px \uAE30\uBC18 \uC2A4\uD398\uC774\uC2F1 \uC2A4\uCF00\uC77C" })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Visual Scale" }), _jsx("div", { className: "spacing-visual", children: SEMANTIC_SPACING.tokens.map((t) => (_jsxs("div", { className: "spacing-item", children: [_jsx("div", { className: "spacing-bar", style: { height: Math.max(t.value, 2) } }), _jsx("div", { className: "spacing-label", children: t.value }), _jsx("div", { className: "spacing-name", children: t.name.replace("spacing.", "") })] }, t.name))) })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Tokens" }), _jsxs("table", { className: "token-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Token" }), _jsx("th", { children: "Value" }), _jsx("th", { children: "Rationale" })] }) }), _jsx("tbody", { children: SEMANTIC_SPACING.tokens.map((t) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("span", { className: "token-name", children: t.name }) }), _jsxs("td", { children: [t.value, "px"] }), _jsx("td", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: t.rationale })] }, t.name))) })] })] })] }));
}
function RadiusPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Radius" }), _jsx("p", { className: "page-desc", children: "7\uB2E8\uACC4 \uCF54\uB108 \uB77C\uC6B4\uB4DC \uC2A4\uCF00\uC77C" })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Visual Scale" }), _jsx("div", { className: "radius-visual", children: SEMANTIC_RADIUS.tokens.map((t) => (_jsxs("div", { className: "radius-item", children: [_jsx("div", { className: "radius-box", style: { borderRadius: t.value === 9999 ? "50%" : t.value } }), _jsx("div", { className: "spacing-label", children: t.value === 9999 ? "full" : `${t.value}px` }), _jsx("div", { className: "spacing-name", children: t.name.replace("radius.", "") })] }, t.name))) })] })] }));
}
function ElevationPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Elevation" }), _jsx("p", { className: "page-desc", children: "Apple HIG \uAE30\uBC18 6\uB2E8\uACC4 \uADF8\uB9BC\uC790. \uB2E4\uC911 \uB808\uC774\uC5B4\uB85C \uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uAE4A\uC774\uAC10" })] }), _jsxs("div", { className: "section", children: [_jsx("h3", { className: "section-title", children: "Visual Scale" }), _jsx("div", { className: "elevation-visual", children: SEMANTIC_ELEVATION.tokens.map((t) => {
                            const shadow = t.value.shadows.length > 0
                                ? t.value.shadows.map((s) => `${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px rgba(${hexToRgb(s.color)},${s.opacity})`).join(", ")
                                : "none";
                            return (_jsxs("div", { className: "elevation-item", children: [_jsx("div", { className: "elevation-box", style: { boxShadow: shadow }, children: t.name.replace("elevation.", "") }), _jsx("div", { className: "spacing-name", children: t.name })] }, t.name));
                        }) })] })] }));
}
function BorderPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Border" }), _jsx("p", { className: "page-desc", children: "5\uB2E8\uACC4 \uBCF4\uB354 \uB450\uAED8" })] }), _jsx("div", { className: "section", children: _jsxs("table", { className: "token-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Token" }), _jsx("th", { children: "Preview" }), _jsx("th", { children: "Rationale" })] }) }), _jsx("tbody", { children: SEMANTIC_BORDER.tokens.filter((t) => t.value.width > 0).map((t) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("span", { className: "token-name", children: t.name }) }), _jsxs("td", { children: [_jsx("div", { style: { width: 80, height: 0, borderTop: `${t.value.width}px ${t.value.style} var(--color-label-alternative)`, margin: "8px 0" } }), t.value.width, "px ", t.value.style] }), _jsx("td", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: t.rationale })] }, t.name))) })] }) })] }));
}
function ConstraintsPage() {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: "Constraints" }), _jsxs("p", { className: "page-desc", children: ["\uD1A0\uD070 \uC0AC\uC6A9 \uADDC\uCE59 \uC5D4\uC9C4 \u2014 ", CONSTRAINTS.rules.length, "\uAC1C \uADDC\uCE59"] })] }), _jsx("div", { className: "section", children: CONSTRAINTS.rules.map((r, i) => (_jsxs("div", { className: "constraint-card", children: [_jsx("div", { className: `constraint-icon ${r.severity === "error" ? "rule" : "info"}`, children: r.severity === "error" ? "!" : "i" }), _jsxs("div", { children: [_jsx("div", { className: "constraint-rule", children: r.description }), _jsx("div", { className: "constraint-rationale", children: r.rationale }), _jsx("div", { style: { marginTop: 6 }, children: _jsx("span", { className: "token-name", children: Array.isArray(r.target) ? r.target.join(", ") : r.target }) })] })] }, i))) })] }));
}
// --- Input Playground ---
function PlaygroundRadio({ label, value, options, onChange }) {
    return (_jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: label }), options.map((opt) => (_jsxs("label", { className: "pg-control__option", children: [_jsx("input", { type: "radio", name: label, value: opt.value, checked: value === opt.value, onChange: () => onChange(opt.value) }), _jsx("span", { children: opt.label })] }, opt.value)))] }));
}
function PlaygroundToggle({ label, checked, onChange }) {
    return (_jsxs("label", { className: "pg-control__option", children: [_jsx("input", { type: "checkbox", checked: checked, onChange: (e) => onChange(e.target.checked) }), _jsx("span", { children: label })] }));
}
function InputPlayground() {
    const [variant, setVariant] = useState("box");
    const [size, setSize] = useState("large");
    const [state, setState] = useState("default");
    const [labelPos, setLabelPos] = useState("outside");
    const [showLabel, setShowLabel] = useState(true);
    const [showHelper, setShowHelper] = useState(false);
    const [showCount, setShowCount] = useState(false);
    const [showPrefix, setShowPrefix] = useState(false);
    const [showSuffix, setShowSuffix] = useState(false);
    const [inputType, setInputType] = useState("default");
    const commonProps = {
        variant,
        size: variant === "hero" ? undefined : size,
        label: showLabel ? "라벨" : undefined,
        labelPosition: labelPos,
        placeholder: "텍스트를 입력하세요",
        helperText: showHelper ? "도움말 텍스트입니다" : undefined,
        hasError: state === "error",
        errorMessage: state === "error" ? "올바른 형식이 아닙니다" : undefined,
        disabled: state === "disabled",
        readOnly: state === "readOnly",
        prefix: showPrefix ? "₩" : undefined,
        suffix: showSuffix ? "원" : undefined,
        showCount,
        maxLength: showCount ? 50 : undefined,
    };
    const renderInput = () => {
        if (inputType === "clearable")
            return _jsx(InputClearable, { ...commonProps, onClear: () => { } });
        if (inputType === "password")
            return _jsx(InputPassword, { ...commonProps });
        return _jsx(Input, { ...commonProps });
    };
    return (_jsxs("div", { className: "playground", children: [_jsx("div", { className: "playground__preview", children: _jsx("div", { style: { width: "100%", maxWidth: variant === "hero" ? 480 : 360 }, children: renderInput() }) }), _jsxs("div", { className: "playground__controls", children: [_jsx(PlaygroundRadio, { label: "Variant", value: variant, options: [
                            { label: "Box", value: "box" },
                            { label: "Line", value: "line" },
                            { label: "Hero", value: "hero" },
                        ], onChange: (v) => setVariant(v) }), variant !== "hero" && (_jsx(PlaygroundRadio, { label: "Size", value: size, options: [
                            { label: "Large", value: "large" },
                            { label: "Medium", value: "medium" },
                            { label: "Small", value: "small" },
                        ], onChange: (v) => setSize(v) })), _jsx(PlaygroundRadio, { label: "State", value: state, options: [
                            { label: "Default", value: "default" },
                            { label: "Error", value: "error" },
                            { label: "Disabled", value: "disabled" },
                            { label: "ReadOnly", value: "readOnly" },
                        ], onChange: (v) => setState(v) }), _jsx(PlaygroundRadio, { label: "Type", value: inputType, options: [
                            { label: "Default", value: "default" },
                            { label: "Clearable", value: "clearable" },
                            { label: "Password", value: "password" },
                        ], onChange: (v) => setInputType(v) }), variant !== "line" && (_jsx(PlaygroundRadio, { label: "Label Position", value: labelPos, options: [
                            { label: "Outside", value: "outside" },
                            { label: "Floating", value: "floating" },
                        ], onChange: (v) => setLabelPos(v) })), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Options" }), _jsx(PlaygroundToggle, { label: "Label", checked: showLabel, onChange: setShowLabel }), _jsx(PlaygroundToggle, { label: "Helper Text", checked: showHelper, onChange: setShowHelper }), _jsx(PlaygroundToggle, { label: "Counter", checked: showCount, onChange: setShowCount }), _jsx(PlaygroundToggle, { label: "Prefix (\u20A9)", checked: showPrefix, onChange: setShowPrefix }), _jsx(PlaygroundToggle, { label: "Suffix (\uC6D0)", checked: showSuffix, onChange: setShowSuffix })] })] })] }));
}
function CardPlayground() {
    const [variant, setVariant] = useState("outlined");
    const [size, setSize] = useState("medium");
    const [titleSize, setTitleSize] = useState("md");
    const [showTitle, setShowTitle] = useState(true);
    const [showDescription, setShowDescription] = useState(false);
    const [showAction, setShowAction] = useState(false);
    const [noPadding, setNoPadding] = useState(false);
    return (_jsxs("div", { className: "playground", children: [_jsx("div", { className: "playground__preview", style: variant === "glass" || variant === "surface" ? { background: "var(--color-background-normal)" } : undefined, children: _jsx("div", { style: { width: "100%", maxWidth: 480 }, children: _jsx(Card, { variant: variant, size: size, titleSize: titleSize, title: showTitle ? "카드 제목" : undefined, description: showDescription ? "카드에 대한 부연 설명 텍스트입니다" : undefined, action: showAction ? _jsx(Button, { variant: "weak-neutral", size: "small", children: "Action" }) : undefined, noPadding: noPadding, children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", padding: noPadding ? "var(--spacing-16)" : undefined }, children: "\uCF58\uD150\uCE20 \uC601\uC5ED" }) }) }) }), _jsxs("div", { className: "playground__controls", children: [_jsx(PlaygroundRadio, { label: "Variant", value: variant, options: [
                            { label: "Outlined", value: "outlined" },
                            { label: "Elevated", value: "elevated" },
                            { label: "Surface", value: "surface" },
                            { label: "Filled", value: "filled" },
                            { label: "Glass", value: "glass" },
                        ], onChange: (v) => setVariant(v) }), _jsx(PlaygroundRadio, { label: "Size", value: size, options: [
                            { label: "Large", value: "large" },
                            { label: "Medium", value: "medium" },
                            { label: "Small", value: "small" },
                        ], onChange: (v) => setSize(v) }), _jsx(PlaygroundRadio, { label: "Title Size", value: titleSize, options: [
                            { label: "Large", value: "lg" },
                            { label: "Medium", value: "md" },
                            { label: "Small", value: "sm" },
                        ], onChange: (v) => setTitleSize(v) }), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Options" }), _jsx(Checkbox.Square, { size: 18, label: "Title", checked: showTitle, onChange: setShowTitle }), _jsx(Checkbox.Square, { size: 18, label: "Description", checked: showDescription, onChange: setShowDescription }), _jsx(Checkbox.Square, { size: 18, label: "Action", checked: showAction, onChange: setShowAction }), _jsx(Checkbox.Square, { size: 18, label: "No Padding", checked: noPadding, onChange: setNoPadding })] })] })] }));
}
function SegmentedControlPreview() {
    const [val1, setVal1] = useState("item1");
    const [val2, setVal2] = useState("item1");
    const [val3, setVal3] = useState("item1");
    const [val4, setVal4] = useState("item1");
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Small (default)" }), _jsxs(SegmentedControl, { size: "small", value: val1, onChange: setVal1, children: [_jsx(SegmentedControl.Item, { value: "item1", children: "\uC544\uC774\uD15C1" }), _jsx(SegmentedControl.Item, { value: "item2", children: "\uC544\uC774\uD15C2" }), _jsx(SegmentedControl.Item, { value: "item3", children: "\uC544\uC774\uD15C3" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Large" }), _jsxs(SegmentedControl, { size: "large", value: val2, onChange: setVal2, children: [_jsx(SegmentedControl.Item, { value: "item1", children: "\uC544\uC774\uD15C1" }), _jsx(SegmentedControl.Item, { value: "item2", children: "\uC544\uC774\uD15C2" }), _jsx(SegmentedControl.Item, { value: "item3", children: "\uC544\uC774\uD15C3" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Fixed alignment (\uB3D9\uC77C \uB108\uBE44)" }), _jsx("div", { style: { width: 320 }, children: _jsxs(SegmentedControl, { size: "small", alignment: "fixed", value: val3, onChange: setVal3, style: { width: "100%" }, children: [_jsx(SegmentedControl.Item, { value: "item1", children: "\uC77C\uAC04" }), _jsx(SegmentedControl.Item, { value: "item2", children: "\uC8FC\uAC04" }), _jsx(SegmentedControl.Item, { value: "item3", children: "\uC6D4\uAC04" })] }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Fluid alignment (\uC2A4\uD06C\uB864)" }), _jsx("div", { style: { width: 320 }, children: _jsxs(SegmentedControl, { size: "small", alignment: "fluid", value: val4, onChange: setVal4, style: { width: "100%" }, children: [_jsx(SegmentedControl.Item, { value: "item1", children: "\uC544\uC774\uD15C1" }), _jsx(SegmentedControl.Item, { value: "item2", children: "\uC544\uC774\uD15C2" }), _jsx(SegmentedControl.Item, { value: "item3", children: "\uC544\uC774\uD15C3" }), _jsx(SegmentedControl.Item, { value: "item4", children: "\uC544\uC774\uD15C4" }), _jsx(SegmentedControl.Item, { value: "item5", children: "\uC544\uC774\uD15C5" }), _jsx(SegmentedControl.Item, { value: "item6", children: "\uC544\uC774\uD15C6" }), _jsx(SegmentedControl.Item, { value: "item7", children: "\uC544\uC774\uD15C7" }), _jsx(SegmentedControl.Item, { value: "item8", children: "\uC544\uC774\uD15C8" }), _jsx(SegmentedControl.Item, { value: "item9", children: "\uC544\uC774\uD15C9" }), _jsx(SegmentedControl.Item, { value: "item10", children: "\uC544\uC774\uD15C10" })] }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Disabled" }), _jsxs(SegmentedControl, { size: "small", defaultValue: "item1", disabled: true, children: [_jsx(SegmentedControl.Item, { value: "item1", children: "\uC544\uC774\uD15C1" }), _jsx(SegmentedControl.Item, { value: "item2", children: "\uC544\uC774\uD15C2" }), _jsx(SegmentedControl.Item, { value: "item3", children: "\uC544\uC774\uD15C3" })] })] })] }));
}
function StatItemPlayground() {
    const [size, setSize] = useState("lg");
    const [badgePos, setBadgePos] = useState("inline");
    const [showUnit, setShowUnit] = useState(true);
    const [showBadge, setShowBadge] = useState(true);
    const [showDescription, setShowDescription] = useState(true);
    const [showAnimate, setShowAnimate] = useState(true);
    return (_jsxs("div", { className: "playground", children: [_jsx("div", { className: "playground__preview", children: _jsx("div", { style: { width: "100%", maxWidth: 480 }, children: _jsx(StatItem, { size: size, label: "\uC7AC\uC81C\uC791\uC728", value: "12.5", unit: showUnit ? "%" : undefined, badge: showBadge ? _jsx(Badge, { variant: "weak", color: "success", size: "small", children: "\uC548\uC815" }) : undefined, badgePosition: badgePos, description: showDescription ? "전체 32건 중 4건" : undefined, animate: showAnimate }, showAnimate ? "animate" : "static") }) }), _jsxs("div", { className: "playground__controls", children: [_jsx(PlaygroundRadio, { label: "Size", value: size, options: [
                            { label: "Large", value: "lg" },
                            { label: "Medium", value: "md" },
                            { label: "Small", value: "sm" },
                        ], onChange: (v) => setSize(v) }), _jsx(PlaygroundRadio, { label: "Badge Position", value: badgePos, options: [
                            { label: "Inline", value: "inline" },
                            { label: "End", value: "end" },
                        ], onChange: (v) => setBadgePos(v) }), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Options" }), _jsx(Checkbox.Square, { size: 18, label: "Unit", checked: showUnit, onChange: setShowUnit }), _jsx(Checkbox.Square, { size: 18, label: "Badge", checked: showBadge, onChange: setShowBadge }), _jsx(Checkbox.Square, { size: 18, label: "Description", checked: showDescription, onChange: setShowDescription }), _jsx(Checkbox.Square, { size: 18, label: "Animate", checked: showAnimate, onChange: setShowAnimate })] })] })] }));
}
function SectionHeaderPlayground() {
    const [size, setSize] = useState("md");
    const [headingLevel, setHeadingLevel] = useState("h3");
    const [showDescription, setShowDescription] = useState(true);
    const [showTrailing, setShowTrailing] = useState(true);
    const [trailingKind, setTrailingKind] = useState("button");
    const [segVal, setSegVal] = useState("week");
    const trailingNode = trailingKind === "button" ? (_jsx(Button, { variant: "weak-neutral", size: "small", children: "\uC804\uCCB4\uBCF4\uAE30" })) : trailingKind === "icon" ? (_jsx(IconButton, { variant: "weak-neutral", size: "small", icon: _jsx(Settings, {}), "aria-label": "\uC124\uC815" })) : trailingKind === "link" ? (_jsx(Button, { variant: "weak", color: "primary", size: "small", icon: _jsx(ExternalLink, {}), iconPosition: "trailing", children: "\uBC14\uB85C\uAC00\uAE30" })) : (_jsxs(SegmentedControl, { size: "small", value: segVal, onChange: setSegVal, children: [_jsx(SegmentedControl.Item, { value: "day", children: "\uC77C\uAC04" }), _jsx(SegmentedControl.Item, { value: "week", children: "\uC8FC\uAC04" }), _jsx(SegmentedControl.Item, { value: "month", children: "\uC6D4\uAC04" })] }));
    return (_jsxs("div", { className: "playground", children: [_jsx("div", { className: "playground__preview", children: _jsx("div", { style: { width: "100%", maxWidth: 520 }, children: _jsx(SectionHeader, { size: size, as: headingLevel, title: "\uC774\uBC88 \uC8FC \uB9AC\uD3EC\uD2B8", description: showDescription ? "2026년 4월 5일 ~ 11일 집계 기준" : undefined, trailing: showTrailing ? trailingNode : undefined }) }) }), _jsxs("div", { className: "playground__controls", children: [_jsx(PlaygroundRadio, { label: "Size", value: size, options: [
                            { label: "Large", value: "lg" },
                            { label: "Medium", value: "md" },
                            { label: "Small", value: "sm" },
                        ], onChange: (v) => setSize(v) }), _jsx(PlaygroundRadio, { label: "Heading Level", value: headingLevel, options: [
                            { label: "h2", value: "h2" },
                            { label: "h3", value: "h3" },
                            { label: "h4", value: "h4" },
                        ], onChange: (v) => setHeadingLevel(v) }), _jsx(PlaygroundRadio, { label: "Trailing", value: trailingKind, options: [
                            { label: "Button", value: "button" },
                            { label: "Icon", value: "icon" },
                            { label: "Link", value: "link" },
                            { label: "SegmentedControl", value: "segmented" },
                        ], onChange: (v) => setTrailingKind(v) }), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Options" }), _jsx(Checkbox.Square, { size: 18, label: "Description", checked: showDescription, onChange: setShowDescription }), _jsx(Checkbox.Square, { size: 18, label: "Trailing", checked: showTrailing, onChange: setShowTrailing })] })] })] }));
}
// --- Component Page with REAL component previews ---
function ComponentPreview({ compName }) {
    const id = slug(compName);
    if (id === "button") {
        return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Fill" }), _jsxs("div", { className: "preview-row", children: [_jsx(Button, { variant: "fill", color: "primary", size: "large", children: "Primary" }), _jsx(Button, { variant: "fill", color: "danger", size: "large", children: "Danger" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Weak" }), _jsxs("div", { className: "preview-row", children: [_jsx(Button, { variant: "weak", color: "primary", size: "large", children: "Primary" }), _jsx(Button, { variant: "weak", color: "danger", size: "large", children: "Danger" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Weak Neutral" }), _jsxs("div", { className: "preview-row", children: [_jsx(Button, { variant: "weak-neutral", size: "large", children: "Neutral" }), _jsx(Button, { variant: "weak-neutral", size: "large", disabled: true, children: "Disabled" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { className: "preview-row", style: { alignItems: "flex-end" }, children: [_jsx(Button, { variant: "fill", color: "primary", size: "xlarge", children: "XLarge" }), _jsx(Button, { variant: "fill", color: "primary", size: "large", children: "Large" }), _jsx(Button, { variant: "fill", color: "primary", size: "medium", children: "Medium" }), _jsx(Button, { variant: "fill", color: "primary", size: "small", children: "Small" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "States" }), _jsxs("div", { className: "preview-row", children: [_jsx(Button, { variant: "fill", color: "primary", size: "large", children: "Default" }), _jsx(Button, { variant: "fill", color: "primary", size: "large", disabled: true, children: "Disabled" }), _jsx(Button, { variant: "fill", color: "primary", size: "large", loading: true, children: "Loading" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Pairs" }), _jsxs("div", { className: "preview-row", children: [_jsx(Button, { variant: "fill", color: "primary", size: "large", children: "\uD655\uC778" }), _jsx(Button, { variant: "weak", color: "primary", size: "large", children: "\uCDE8\uC18C" })] }), _jsxs("div", { className: "preview-row", style: { marginTop: 4 }, children: [_jsx(Button, { variant: "fill", color: "danger", size: "large", children: "\uC0AD\uC81C" }), _jsx(Button, { variant: "weak", color: "danger", size: "large", children: "\uCDE8\uC18C" })] })] })] }));
    }
    if (id === "icon-button") {
        const PlaceholderIcon = ({ size = 20 }) => (_jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "M12 5v14M5 12h14" }) }));
        const CloseIcon = ({ size = 20 }) => (_jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "M18 6L6 18M6 6l12 12" }) }));
        const MoreIcon = ({ size = 20 }) => (_jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", children: [_jsx("circle", { cx: "12", cy: "5", r: "1.5" }), _jsx("circle", { cx: "12", cy: "12", r: "1.5" }), _jsx("circle", { cx: "12", cy: "19", r: "1.5" })] }));
        return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Variants" }), _jsxs("div", { className: "preview-row", children: [_jsx(IconButton, { variant: "solid", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" }), _jsx(IconButton, { variant: "weak", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" }), _jsx(IconButton, { variant: "weak-neutral", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" }), _jsx(IconButton, { variant: "outline", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" }), _jsx(IconButton, { variant: "ghost", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" })] }), _jsxs("div", { className: "preview-row", style: { marginTop: 4 }, children: [_jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "solid" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "weak" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "weak-neutral" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "outline" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "ghost" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center" }, children: [_jsx(IconButton, { variant: "outline", size: "large", icon: _jsx(PlaceholderIcon, { size: 24 }), "aria-label": "\uCD94\uAC00 (large)" }), _jsx(IconButton, { variant: "outline", size: "medium", icon: _jsx(PlaceholderIcon, { size: 20 }), "aria-label": "\uCD94\uAC00 (medium)" }), _jsx(IconButton, { variant: "outline", size: "small", icon: _jsx(PlaceholderIcon, { size: 16 }), "aria-label": "\uCD94\uAC00 (small)" })] }), _jsxs("div", { className: "preview-row", style: { marginTop: 4 }, children: [_jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "large (48)" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "medium (40)" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "small (32)" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "States" }), _jsxs("div", { className: "preview-row", children: [_jsx(IconButton, { variant: "solid", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uAE30\uBCF8" }), _jsx(IconButton, { variant: "solid", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uBE44\uD65C\uC131", disabled: true }), _jsx(IconButton, { variant: "ghost", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uAE30\uBCF8" }), _jsx(IconButton, { variant: "ghost", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uBE44\uD65C\uC131", disabled: true })] }), _jsxs("div", { className: "preview-row", style: { marginTop: 4 }, children: [_jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "solid" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "solid disabled" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "ghost" }), _jsx("span", { style: { fontSize: 12, color: "var(--color-label-neutral)" }, children: "ghost disabled" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Use Cases" }), _jsxs("div", { className: "preview-row", children: [_jsx(IconButton, { variant: "ghost", icon: _jsx(CloseIcon, {}), "aria-label": "\uB2EB\uAE30" }), _jsx(IconButton, { variant: "ghost", icon: _jsx(MoreIcon, {}), "aria-label": "\uB354\uBCF4\uAE30" }), _jsx(IconButton, { variant: "outline", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uCD94\uAC00" }), _jsx(IconButton, { variant: "solid", icon: _jsx(PlaceholderIcon, {}), "aria-label": "\uC0C8\uB85C \uB9CC\uB4E4\uAE30" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "src (URL)" }), _jsxs("div", { className: "preview-row", children: [_jsx(IconButton, { src: "https://static.toss.im/icons/svg/icon-search-bold-mono.svg", variant: "ghost", "aria-label": "\uAC80\uC0C9\uD558\uAE30" }), _jsx(IconButton, { src: "https://static.toss.im/icons/svg/icon-line-three-mono.svg", variant: "ghost", "aria-label": "\uBA54\uB274 \uC5F4\uAE30" }), _jsx(IconButton, { src: "https://static.toss.im/icons/svg/icon-alarm-mono.svg", variant: "ghost", "aria-label": "\uC54C\uB9BC \uC5F4\uAE30" }), _jsx(IconButton, { src: "https://static.toss.im/icons/svg/icon-setting-mono.svg", variant: "ghost", "aria-label": "\uC124\uC815 \uC5F4\uAE30" })] })] })] }));
    }
    if (id === "input") {
        return (_jsxs(_Fragment, { children: [_jsx(InputPlayground, {}), _jsxs("div", { className: "preview-box", style: { marginTop: 24 }, children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Variants" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 20, maxWidth: 360 }, children: [_jsx(Input, { variant: "box", label: "Box", placeholder: "\uC774\uB984\uC744 \uC785\uB825\uD558\uC138\uC694" }), _jsx(Input, { variant: "line", label: "Line", placeholder: "\uC774\uB984\uC744 \uC785\uB825\uD558\uC138\uC694" })] }), _jsx("div", { style: { maxWidth: 480, marginTop: 20 }, children: _jsx(Input, { variant: "hero", placeholder: "\uAC80\uC0C9\uC5B4\uB97C \uC785\uB825\uD558\uC138\uC694" }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "States" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, maxWidth: 360 }, children: [_jsx(Input, { variant: "box", label: "\uC5D0\uB7EC", placeholder: "\uC774\uBA54\uC77C", hasError: true, errorMessage: "\uC62C\uBC14\uB978 \uC774\uBA54\uC77C \uD615\uC2DD\uC774 \uC544\uB2D9\uB2C8\uB2E4" }), _jsx(Input, { variant: "box", label: "\uBE44\uD65C\uC131", placeholder: "\uC785\uB825 \uBD88\uAC00", disabled: true }), _jsx(Input, { variant: "box", label: "\uC77D\uAE30 \uC804\uC6A9", value: "\uC218\uC815 \uBD88\uAC00 \uD14D\uC2A4\uD2B8", readOnly: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sub-components" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, maxWidth: 360 }, children: [_jsx(InputClearable, { variant: "box", label: "Clearable", defaultValue: "test@company.com", onClear: () => { } }), _jsx(InputPassword, { variant: "box", label: "Password", placeholder: "\uBE44\uBC00\uBC88\uD638\uB97C \uC785\uB825\uD558\uC138\uC694" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Features" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16, maxWidth: 360 }, children: [_jsx(Input, { variant: "box", label: "\uC774\uB984", labelPosition: "floating" }), _jsx(Input, { variant: "box", prefix: "\u20A9", suffix: "\uC6D0", placeholder: "\uAE08\uC561 \uC785\uB825" }), _jsx(Input, { variant: "box", label: "\uC790\uAE30\uC18C\uAC1C", placeholder: "\uC790\uAE30\uC18C\uAC1C\uB97C \uC785\uB825\uD558\uC138\uC694", showCount: true, maxLength: 100, helperText: "\uAC04\uB2E8\uD558\uAC8C \uC791\uC131\uD574\uC8FC\uC138\uC694" })] })] })] })] }));
    }
    if (id === "menu") {
        return _jsx(MenuPreview, {});
    }
    if (id === "badge") {
        const colors = ["neutral", "primary", "error", "success", "warning"];
        const CircleIcon = () => (_jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "currentColor", children: _jsx("circle", { cx: "6", cy: "6", r: "4" }) }));
        return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "SOLID" }), _jsx("div", { className: "preview-row", children: colors.map(c => _jsx(Badge, { variant: "solid", color: c, children: c }, c)) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "WEAK" }), _jsx("div", { className: "preview-row", children: colors.map(c => _jsx(Badge, { variant: "weak", color: c, children: c }, c)) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "OUTLINED" }), _jsx("div", { className: "preview-row", children: colors.map(c => _jsx(Badge, { variant: "outlined", color: c, children: c }, c)) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "SIZES" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center" }, children: [_jsx(Badge, { variant: "weak", color: "primary", size: "medium", children: "Medium" }), _jsx(Badge, { variant: "weak", color: "primary", size: "small", children: "Small" }), _jsx(Badge, { variant: "weak", color: "primary", size: "xsmall", children: "XSmall" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "WITH ICON" }), _jsxs("div", { className: "preview-row", children: [_jsx(Badge, { variant: "weak", color: "success", icon: _jsx(CircleIcon, {}), children: "\uD65C\uC131" }), _jsx(Badge, { variant: "solid", color: "error", icon: _jsx(CircleIcon, {}), children: "\uAE34\uAE09" }), _jsx(Badge, { variant: "outlined", color: "primary", icon: _jsx(CircleIcon, {}), children: "\uC815\uBCF4" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "HIERARCHY" }), _jsxs("div", { className: "preview-row", children: [_jsx(Badge, { variant: "solid", color: "primary", children: "Level 4" }), _jsx(Badge, { variant: "weak", color: "primary", children: "Level 3" }), _jsx(Badge, { variant: "weak", color: "neutral", children: "Level 2" }), _jsx(Badge, { variant: "outlined", color: "neutral", children: "Level 1" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "BADGE GROUP (gap: medium 8px, small/xsmall 6px)" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsxs(BadgeGroup, { size: "medium", children: [_jsx(Badge, { variant: "weak", color: "primary", children: "\uB514\uC790\uC778" }), _jsx(Badge, { variant: "weak", color: "success", children: "\uC644\uB8CC" }), _jsx(Badge, { variant: "weak", color: "warning", children: "\uB9AC\uBDF0 \uB300\uAE30" }), _jsx(Badge, { variant: "outlined", color: "neutral", children: "v2.1" })] }), _jsxs(BadgeGroup, { size: "small", children: [_jsx(Badge, { variant: "weak", color: "primary", size: "small", children: "React" }), _jsx(Badge, { variant: "weak", color: "success", size: "small", children: "TypeScript" }), _jsx(Badge, { variant: "outlined", color: "neutral", size: "small", children: "CSS" })] })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "COLOR CUSTOMIZE" }), _jsxs("div", { className: "preview-row", children: [_jsx(Badge, { variant: "solid", style: { "--dds-badge-bg": "#7C60D7", "--dds-badge-color": "#fff" }, children: "Custom Solid" }), _jsx(Badge, { variant: "weak", style: { "--dds-badge-bg": "#F9F0FB", "--dds-badge-color": "#9C3EBB" }, children: "Custom Weak" }), _jsx(Badge, { variant: "outlined", style: { "--dds-badge-color": "#F57800", "--dds-badge-border": "#F57800" }, children: "Custom Outlined" })] })] })] }));
    }
    if (id === "checkbox") {
        return _jsx(CheckboxPreview, {});
    }
    if (id === "card") {
        return (_jsxs(_Fragment, { children: [_jsx(CardPlayground, {}), _jsxs("div", { className: "preview-box", style: { marginTop: 24 }, children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Variants" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsx(Card, { variant: "outlined", children: _jsxs("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }, children: [_jsx("strong", { children: "Outlined" }), " \u2014 \uD14C\uB450\uB9AC\uB85C \uC601\uC5ED \uAD6C\uBD84"] }) }), _jsx(Card, { variant: "elevated", children: _jsxs("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }, children: [_jsx("strong", { children: "Elevated" }), " \u2014 \uADF8\uB9BC\uC790\uB85C \uBD80\uC720\uAC10 \uD45C\uD604"] }) }), _jsx("div", { style: { padding: 16, borderRadius: 16, background: "var(--color-background-normal)" }, children: _jsx(Card, { variant: "surface", children: _jsxs("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }, children: [_jsx("strong", { children: "Surface" }), " \u2014 \uD770 \uBA74\uB9CC\uC73C\uB85C \uC601\uC5ED \uAD6C\uBD84"] }) }) }), _jsx(Card, { variant: "filled", children: _jsxs("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }, children: [_jsx("strong", { children: "Filled" }), " \u2014 \uBC30\uACBD \uCC44\uC6C0\uC73C\uB85C \uC601\uC5ED \uAD6C\uBD84"] }) }), _jsx("div", { style: { padding: 16, borderRadius: 16, background: "linear-gradient(135deg, var(--color-primary-normal) 0%, var(--color-accent-purple) 100%)" }, children: _jsx(Card, { variant: "glass", children: _jsxs("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }, children: [_jsx("strong", { children: "Glass" }), " \u2014 \uBC18\uD22C\uBA85 \uBE14\uB7EC \uD6A8\uACFC"] }) }) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Header" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsx(Card, { variant: "outlined", title: "\uCE74\uB4DC \uC81C\uBAA9", titleSize: "lg", description: "titleSize lg \u2014 sub-body.lg.semibold (18px)" }), _jsx(Card, { variant: "outlined", title: "\uCE74\uB4DC \uC81C\uBAA9", titleSize: "md", description: "titleSize md \u2014 body.sm.medium (15px, \uAE30\uBCF8\uAC12)" }), _jsx(Card, { variant: "outlined", title: "\uCE74\uB4DC \uC81C\uBAA9", titleSize: "sm", description: "titleSize sm \u2014 caption.md.medium (13px)" }), _jsx(Card, { variant: "outlined", title: "\uCE74\uB4DC \uC81C\uBAA9", description: "\uBD80\uC5F0 \uC124\uBA85 \uD14D\uC2A4\uD2B8", action: _jsx(Button, { variant: "weak-neutral", size: "small", children: "Action" }), children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "title + description + action" }) }), _jsx(Card, { variant: "outlined", header: _jsx("div", { style: { color: "var(--color-primary-normal)", fontSize: "var(--font-body-sm-size)", fontWeight: "var(--font-weight-medium)" }, children: "Custom Header Slot" }), children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "header slot\uC73C\uB85C \uCEE4\uC2A4\uD140 \uD5E4\uB354" }) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsx(Card, { variant: "outlined", size: "large", children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "Large \u2014 padding 20, radius 20" }) }), _jsx(Card, { variant: "outlined", size: "medium", children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "Medium \u2014 padding 16, radius 16" }) }), _jsx(Card, { variant: "outlined", size: "small", children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "Small \u2014 padding 12, radius 12" }) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Nested Card" }), _jsx(Card, { variant: "outlined", size: "large", children: _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsx("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)", fontWeight: "var(--font-weight-medium)" }, children: "Outer Card (outlined)" }), _jsx(Card, { variant: "filled", size: "small", children: _jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }, children: "Inner Card (filled)" }) })] }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Stat Group Example" }), _jsx(Card, { variant: "outlined", size: "large", noPadding: true, children: _jsxs("div", { style: { display: "flex", alignItems: "stretch" }, children: [_jsxs("div", { style: { flex: 1, padding: "var(--spacing-24)" }, children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "Total" }), _jsx("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }, children: "128" })] }), _jsx("div", { style: { width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" } }), _jsxs("div", { style: { flex: 1, padding: "var(--spacing-24)" }, children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "Active" }), _jsx("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }, children: "42" })] }), _jsx("div", { style: { width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" } }), _jsxs("div", { style: { flex: 1, padding: "var(--spacing-24)" }, children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "Rate" }), _jsx("div", { style: { color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }, children: "32.8%" })] })] }) })] })] })] }));
    }
    if (id === "stat-item") {
        return (_jsxs(_Fragment, { children: [_jsx(StatItemPlayground, {}), _jsxs("div", { className: "preview-box", style: { marginTop: 24 }, children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { style: { display: "flex", gap: 48 }, children: [_jsx(StatItem, { size: "lg", label: "\uCD1D \uC791\uC5C5\uB7C9", value: "128", unit: "\uAC74", description: "\uC774\uBC88 \uAE30\uAC04 \uC644\uB8CC \uC720\uB2DB \uC218", animate: true }), _jsx(StatItem, { size: "md", label: "\uCD1D \uC791\uC5C5\uB7C9", value: "128", unit: "\uAC74", description: "\uC774\uBC88 \uAE30\uAC04 \uC644\uB8CC \uC720\uB2DB \uC218", animate: true }), _jsx(StatItem, { size: "sm", label: "\uCD1D \uC791\uC5C5\uB7C9", value: "128", unit: "\uAC74", description: "\uC774\uBC88 \uAE30\uAC04 \uC644\uB8CC \uC720\uB2DB \uC218", animate: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "With Badge" }), _jsxs("div", { style: { display: "flex", gap: 48 }, children: [_jsx(StatItem, { size: "lg", label: "\uC7AC\uC81C\uC791\uC728", value: "0.0", unit: "%", badge: _jsx(Badge, { variant: "weak", color: "neutral", size: "small", children: "\uC548\uC815" }), description: "0\uAC74", animate: true }), _jsx(StatItem, { size: "lg", label: "\uBD88\uB7C9\uB960", value: "3.2", unit: "%", badge: _jsx(Badge, { variant: "weak", color: "error", size: "small", children: "\uC8FC\uC758" }), description: "12\uAC74", animate: true }), _jsx(StatItem, { size: "lg", label: "\uC644\uB8CC\uC728", value: "98.5", unit: "%", badge: _jsx(Badge, { variant: "weak", color: "success", size: "small", children: "\uC591\uD638" }), description: "394\uAC74", animate: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Badge Position: end" }), _jsx("div", { style: { maxWidth: 320 }, children: _jsx(StatItem, { size: "lg", label: "\uC644\uB8CC\uC728", value: "98.5", unit: "%", badgePosition: "end", badge: _jsx(Badge, { variant: "weak", color: "success", size: "small", children: "\uC591\uD638" }), description: "394\uAC74" }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Card + StatItem Group (\uC2E4\uC81C \uC0AC\uC6A9 \uD328\uD134)" }), _jsx(Card, { variant: "outlined", size: "large", noPadding: true, children: _jsxs("div", { style: { display: "flex", alignItems: "stretch" }, children: [_jsx("div", { style: { flex: 1, padding: "var(--spacing-20)" }, children: _jsx(StatItem, { size: "lg", label: "\uCD1D \uC791\uC5C5\uB7C9", value: "0", unit: "\uAC74", description: "\uC774\uBC88 \uAE30\uAC04 \uC644\uB8CC \uC720\uB2DB \uC218" }) }), _jsx("div", { style: { width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" } }), _jsx("div", { style: { flex: 1, padding: "var(--spacing-20)" }, children: _jsx(StatItem, { size: "lg", label: "\uC7AC\uC81C\uC791\uC728", value: "0.0", unit: "%", badge: _jsx(Badge, { variant: "weak", color: "neutral", size: "small", children: "\uC548\uC815" }), description: "0\uAC74" }) }), _jsx("div", { style: { width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" } }), _jsx("div", { style: { flex: 1, padding: "var(--spacing-20)" }, children: _jsx(StatItem, { size: "lg", label: "\uC218\uC815\uC728", value: "0.0", unit: "%", badge: _jsx(Badge, { variant: "weak", color: "neutral", size: "small", children: "\uC548\uC815" }), description: "0\uAC74" }) })] }) })] })] })] }));
    }
    if (id === "segmented-control") {
        return _jsx(SegmentedControlPreview, {});
    }
    if (id === "section-header") {
        return _jsx(SectionHeaderPreview, {});
    }
    if (id === "section-message") {
        return _jsx(SectionMessagePreview, {});
    }
    if (id === "filter-button") {
        return (_jsxs(_Fragment, { children: [_jsx(FilterButtonPlayground, {}), _jsx("div", { style: { marginTop: 24 }, children: _jsx(FilterButtonPreview, {}) })] }));
    }
    if (id === "date-picker") {
        return _jsx(DatePickerPreview, {});
    }
    return null;
}
function DatePickerPreview() {
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 29);
    const [rangeValue, setRangeValue] = useState({
        start: thirtyDaysAgo,
        end: today,
    });
    const [singleValue, setSingleValue] = useState(today);
    const [smallRange, setSmallRange] = useState(null);
    const [largeRange, setLargeRange] = useState(null);
    const [customPresetRange, setCustomPresetRange] = useState(null);
    const sixMonthsAgo = new Date(today);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    const oneMonthAhead = new Date(today);
    oneMonthAhead.setMonth(today.getMonth() + 1);
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Range (\uAE30\uBCF8 \uD504\uB9AC\uC14B 7/14/30/90\uC77C)" }), _jsx("div", { className: "preview-row", children: _jsx(DatePicker, { mode: "range", value: rangeValue, onChange: setRangeValue, min: sixMonthsAgo, max: today }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Single" }), _jsx("div", { className: "preview-row", children: _jsx(DatePicker, { mode: "single", value: singleValue, onChange: setSingleValue, min: sixMonthsAgo, max: oneMonthAhead }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Custom presets" }), _jsx("div", { className: "preview-row", children: _jsx(DatePicker, { mode: "range", value: customPresetRange, onChange: setCustomPresetRange, presets: [
                                { label: "이번 주", days: 7 },
                                { label: "2주", days: 14 },
                                { label: "이번 달", days: 30 },
                                { label: "분기", days: 90 },
                                { label: "반년", days: 180 },
                            ], max: today, placeholder: "\uAE30\uAC04\uC744 \uC120\uD0DD\uD558\uC138\uC694" }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center" }, children: [_jsx(DatePicker, { mode: "range", size: "small", value: smallRange, onChange: setSmallRange, max: today, placeholder: "Small" }), _jsx(DatePicker, { mode: "range", size: "medium", value: rangeValue, onChange: setRangeValue, max: today }), _jsx(DatePicker, { mode: "range", size: "large", value: largeRange, onChange: setLargeRange, max: today, placeholder: "Large" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Disabled" }), _jsx("div", { className: "preview-row", children: _jsx(DatePicker, { mode: "range", disabled: true, value: { start: thirtyDaysAgo, end: today } }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "No presets" }), _jsx("div", { className: "preview-row", children: _jsx(DatePicker, { mode: "range", presets: [], max: today }) })] }), _jsxs("div", { className: "preview-section", children: [_jsxs("div", { className: "preview-section-title", children: ["Single month (months=", 1, ")"] }), _jsxs("div", { className: "preview-row", children: [_jsx(DatePicker, { mode: "range", months: 1, presets: [], max: today, placeholder: "\uD55C \uB2EC \uBCF4\uAE30" }), _jsx(DatePicker, { mode: "single", months: 1, max: oneMonthAhead, placeholder: "\uB2E8\uC77C \uB0A0\uC9DC" })] })] })] }));
}
function FilterButtonPlayground() {
    const [tone, setTone] = useState("neutral");
    const [size, setSize] = useState("medium");
    const [state, setState] = useState("default");
    const [showCaret, setShowCaret] = useState(true);
    const [showCount, setShowCount] = useState(false);
    const [label, setLabel] = useState("요청된 의뢰서");
    return (_jsxs("div", { className: "playground", children: [_jsx("div", { className: "playground__preview", children: _jsx(FilterButton, { tone: tone, size: size, open: state === "open", disabled: state === "disabled", caret: showCaret, count: showCount ? 289 : undefined, children: label }) }), _jsxs("div", { className: "playground__controls", children: [_jsx(PlaygroundRadio, { label: "Tone", value: tone, options: [
                            { label: "Neutral", value: "neutral" },
                            { label: "Primary", value: "primary" },
                            { label: "Warning", value: "warning" },
                            { label: "Success", value: "success" },
                            { label: "Danger", value: "danger" },
                        ], onChange: (v) => setTone(v) }), _jsx(PlaygroundRadio, { label: "Size", value: size, options: [
                            { label: "XSmall", value: "xsmall" },
                            { label: "Small", value: "small" },
                            { label: "Medium", value: "medium" },
                            { label: "Large", value: "large" },
                        ], onChange: (v) => setSize(v) }), _jsx(PlaygroundRadio, { label: "State", value: state, options: [
                            { label: "Default", value: "default" },
                            { label: "Open", value: "open" },
                            { label: "Disabled", value: "disabled" },
                        ], onChange: (v) => setState(v) }), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Label" }), _jsx("input", { type: "text", value: label, onChange: (e) => setLabel(e.target.value), style: {
                                    padding: "6px 10px",
                                    border: "1px solid var(--color-line-solid)",
                                    borderRadius: 8,
                                    font: "inherit",
                                    width: "100%",
                                } })] }), _jsxs("div", { className: "pg-control", children: [_jsx("div", { className: "pg-control__label", children: "Options" }), _jsx(PlaygroundToggle, { label: "Caret (\u2228)", checked: showCaret, onChange: setShowCaret }), _jsx(PlaygroundToggle, { label: "Count (289)", checked: showCount, onChange: setShowCount })] })] })] }));
}
function FilterButtonPreview() {
    const [status, setStatus] = useState("requested");
    const [filter, setFilter] = useState(null);
    const statusLabel = { requested: "요청됨", inProgress: "작업중", sent: "발송됨" }[status];
    const statusTone = { requested: "warning", inProgress: "primary", sent: "success" }[status];
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Tones" }), _jsxs("div", { className: "preview-row", children: [_jsx(FilterButton, { tone: "neutral", children: "\uC694\uCCAD\uB41C \uC758\uB8B0\uC11C" }), _jsx(FilterButton, { tone: "primary", children: "\uC2E0\uADDC" }), _jsx(FilterButton, { tone: "warning", children: "\uC694\uCCAD\uB428" }), _jsx(FilterButton, { tone: "success", children: "\uBC1C\uC1A1\uB428" }), _jsx(FilterButton, { tone: "danger", children: "\uBC18\uB824\uB428" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "With count" }), _jsxs("div", { className: "preview-row", children: [_jsx(FilterButton, { tone: "neutral", count: 289, children: "\uC694\uCCAD\uB41C \uC758\uB8B0\uC11C" }), _jsx(FilterButton, { tone: "primary", count: 172, children: "\uC2E0\uADDC" }), _jsx(FilterButton, { tone: "warning", count: 30, children: "\uC694\uCCAD\uB428" }), _jsx(FilterButton, { tone: "success", count: 86, children: "\uBC1C\uC1A1\uB428" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "No caret (\uB2E8\uC21C \uD1A0\uAE00)" }), _jsxs("div", { className: "preview-row", children: [_jsx(FilterButton, { tone: "neutral", caret: false, children: "\uBBF8\uBC30\uC815" }), _jsx(FilterButton, { tone: "neutral", caret: false, count: 1, children: "\uBBF8\uBC30\uC815" }), _jsx(FilterButton, { tone: "primary", caret: false, children: "\uC801\uC6A9\uB428" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes (\uB192\uC774 24 / 32 / 36 / 40)" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center" }, children: [_jsx(FilterButton, { size: "xsmall", children: "Filter button" }), _jsx(FilterButton, { size: "small", children: "Filter button" }), _jsx(FilterButton, { size: "medium", children: "Filter button" }), _jsx(FilterButton, { size: "large", children: "Filter button" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "States" }), _jsxs("div", { className: "preview-row", children: [_jsx(FilterButton, { tone: "neutral", children: "Default" }), _jsx(FilterButton, { tone: "neutral", open: true, children: "Open" }), _jsx(FilterButton, { tone: "primary", children: "Primary" }), _jsx(FilterButton, { tone: "primary", open: true, children: "Primary Open" }), _jsx(FilterButton, { tone: "neutral", disabled: true, children: "Disabled" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Filter bar (Menu \uC5F0\uB3D9)" }), _jsxs("div", { className: "preview-row", children: [_jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsx(FilterButton, { tone: filter ? "primary" : "neutral", children: filter ?? "전체 작업자" }) }), _jsxs(Menu.Content, { placement: "bottom-start", children: [_jsx(Menu.CheckItem, { checked: filter === null, onCheckedChange: () => setFilter(null), children: "\uC804\uCCB4 \uC791\uC5C5\uC790" }), _jsx(Menu.CheckItem, { checked: filter === "김민수", onCheckedChange: () => setFilter("김민수"), children: "\uAE40\uBBFC\uC218" }), _jsx(Menu.CheckItem, { checked: filter === "이지은", onCheckedChange: () => setFilter("이지은"), children: "\uC774\uC9C0\uC740" }), _jsx(Menu.CheckItem, { checked: filter === "박서준", onCheckedChange: () => setFilter("박서준"), children: "\uBC15\uC11C\uC900" })] })] }), _jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsx(FilterButton, { size: "small", tone: statusTone, children: statusLabel }) }), _jsxs(Menu.Content, { placement: "bottom-start", children: [_jsx(Menu.CheckItem, { checked: status === "requested", onCheckedChange: () => setStatus("requested"), children: "\uC694\uCCAD\uB428" }), _jsx(Menu.CheckItem, { checked: status === "inProgress", onCheckedChange: () => setStatus("inProgress"), children: "\uC791\uC5C5\uC911" }), _jsx(Menu.CheckItem, { checked: status === "sent", onCheckedChange: () => setStatus("sent"), children: "\uBC1C\uC1A1\uB428" })] })] })] })] })] }));
}
function ClosableStack() {
    const [items, setItems] = useState([
        { id: 1, variant: "info", title: "새로운 버전이 배포되었습니다", description: "성능 최적화와 버그 수정이 포함되어 있어요" },
        { id: 2, variant: "positive", title: "동기화가 완료되었습니다" },
        { id: 3, variant: "cautionary", title: "저장 공간이 부족합니다", description: "일부 파일을 삭제해 주세요" },
    ]);
    const reset = () => setItems([
        { id: Date.now() + 1, variant: "info", title: "새로운 버전이 배포되었습니다", description: "성능 최적화와 버그 수정이 포함되어 있어요" },
        { id: Date.now() + 2, variant: "positive", title: "동기화가 완료되었습니다" },
        { id: Date.now() + 3, variant: "cautionary", title: "저장 공간이 부족합니다", description: "일부 파일을 삭제해 주세요" },
    ]);
    return (_jsxs("div", { style: { width: "100%", maxWidth: 560 }, children: [_jsx("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: items.map((it) => (_jsx(SectionMessage, { variant: it.variant, title: it.title, description: it.description, onClose: () => setItems((prev) => prev.filter((x) => x.id !== it.id)) }, it.id))) }), items.length < 3 && (_jsx("div", { style: { marginTop: 12 }, children: _jsx(Button, { variant: "weak-neutral", size: "small", onClick: reset, children: "\uB2E4\uC2DC \uBCF4\uAE30" }) }))] }));
}
function SectionMessagePreview() {
    const [visible, setVisible] = useState(true);
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Variants (\uAE30\uBCF8 filled \uC544\uC774\uCF58)" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 560 }, children: [_jsx(SectionMessage, { variant: "info", title: "\uC774\uBC88 \uC8FC \uAE08\uC694\uC77C \uC624\uD6C4 10\uC2DC\uC5D0 \uC810\uAC80\uC774 \uC608\uC815\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4", description: "\uC810\uAC80 \uC911\uC5D0\uB294 \uC77C\uBD80 \uAE30\uB2A5\uC774 \uC77C\uC2DC\uC801\uC73C\uB85C \uC911\uB2E8\uB429\uB2C8\uB2E4" }), _jsx(SectionMessage, { variant: "positive", title: "\uBCC0\uACBD\uC0AC\uD56D\uC774 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4", description: "\uBAA8\uB4E0 \uD56D\uBAA9\uC774 \uC815\uC0C1\uC801\uC73C\uB85C \uBC18\uC601\uB418\uC5C8\uC2B5\uB2C8\uB2E4" }), _jsx(SectionMessage, { variant: "cautionary", title: "\uC77C\uBD80 \uD56D\uBAA9\uC774 \uB204\uB77D\uB418\uC5C8\uC2B5\uB2C8\uB2E4", description: "\uD544\uC218 \uC785\uB825\uB780\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uC8FC\uC138\uC694" }), _jsx(SectionMessage, { variant: "negative", title: "\uC694\uCCAD\uC744 \uCC98\uB9AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4", description: "\uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uC8FC\uC138\uC694" }), _jsx(SectionMessage, { variant: "magic", title: "\uC0C1\uC138 \uBD84\uC11D \uBCF4\uAE30" }), _jsx(SectionMessage, { variant: "custom", title: "\uC0C8\uB85C\uC6B4 \uBCA0\uD0C0 \uAE30\uB2A5\uC774 \uC5F4\uB838\uC5B4\uC694", description: "\uC124\uC815 \uD398\uC774\uC9C0\uC5D0\uC11C \uD65C\uC131\uD654\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Title only (\uC218\uC9C1 \uC911\uC559 \uC815\uB82C)" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 560 }, children: [_jsx(SectionMessage, { variant: "info", title: "\uAC04\uACB0\uD55C \uD55C \uC904 \uC548\uB0B4\uC785\uB2C8\uB2E4" }), _jsx(SectionMessage, { variant: "positive", title: "\uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4" }), _jsx(SectionMessage, { variant: "negative", title: "\uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Long description (\uC544\uC774\uCF58\uC774 title \uCCAB \uC904\uC5D0 \uACE0\uC815)" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 520 }, children: [_jsx(SectionMessage, { variant: "cautionary", title: "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD\uC0AC\uD56D\uC774 \uC788\uC2B5\uB2C8\uB2E4", description: "\uC774 \uD398\uC774\uC9C0\uB97C \uB5A0\uB098\uBA74 \uCD5C\uADFC \uC785\uB825\uD55C \uB0B4\uC6A9\uC774 \uBAA8\uB450 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uACC4\uC18D \uD3B8\uC9D1\uD558\uB824\uBA74 \uCDE8\uC18C\uB97C \uB204\uB974\uACE0, \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uBCC0\uACBD \uB0B4\uC6A9\uC744 \uC720\uC9C0\uD558\uB824\uBA74 \uC800\uC7A5\uD558\uAE30\uB97C \uB20C\uB7EC\uC8FC\uC138\uC694. \uD55C\uBC88 \uC800\uC7A5\uB41C \uB0B4\uC6A9\uC740 \uBCF5\uAD6C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4." }), _jsx(SectionMessage, { variant: "negative", title: "\uC694\uCCAD\uC744 \uCC98\uB9AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4", description: "\uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC774 \uBD88\uC548\uC815\uD574 \uC11C\uBC84\uC640\uC758 \uD1B5\uC2E0\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uC8FC\uC138\uC694. \uBB38\uC81C\uAC00 \uACC4\uC18D\uB418\uBA74 \uACE0\uAC1D\uC13C\uD130\uB85C \uBB38\uC758\uD574\uC8FC\uC138\uC694." })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 560 }, children: [_jsx(SectionMessage, { size: "md", variant: "info", title: "md (\uAE30\uBCF8) \u2014 \uD398\uC774\uC9C0 \uC601\uC5ED \uC0C1\uB2E8", description: "body.sm.medium title + caption.md.regular description" }), _jsx(SectionMessage, { size: "sm", variant: "info", title: "sm \u2014 \uCE74\uB4DC\u00B7\uD3FC \uB0B4\uBD80 \uC778\uB77C\uC778", description: "caption.md.medium title" })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "With actions" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 560 }, children: [_jsx(SectionMessage, { variant: "cautionary", title: "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD\uC0AC\uD56D\uC774 \uC788\uC2B5\uB2C8\uB2E4", description: "\uD398\uC774\uC9C0\uB97C \uB5A0\uB098\uAE30 \uC804\uC5D0 \uC800\uC7A5\uD574\uC8FC\uC138\uC694", actions: _jsxs(_Fragment, { children: [_jsx(Button, { variant: "weak", color: "primary", size: "small", children: "\uC800\uC7A5\uD558\uAE30" }), _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uB098\uC911\uC5D0" })] }) }), _jsx(SectionMessage, { variant: "info", title: "\uC0C8\uB85C\uC6B4 \uC5C5\uB370\uC774\uD2B8\uAC00 \uC788\uC2B5\uB2C8\uB2E4", trailing: _jsx(Button, { variant: "weak", color: "primary", size: "small", children: "\uC790\uC138\uD788 \uBCF4\uAE30" }) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Closable (\uB2EB\uC744 \uB54C \uBD80\uB4DC\uB7EC\uC6B4 collapse \uBAA8\uC158)" }), _jsx(ClosableStack, {}), _jsx("div", { style: { width: "100%", maxWidth: 560, marginTop: 12 }, children: visible ? (_jsx(SectionMessage, { variant: "positive", title: "\uD504\uB85C\uD544\uC774 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4", description: "\uB2EB\uAE30 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uC774 \uBA54\uC2DC\uC9C0\uB97C \uC228\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4", onClose: () => setVisible(false) })) : (_jsx(Button, { variant: "weak-neutral", size: "small", onClick: () => setVisible(true), children: "\uB2E4\uC2DC \uBCF4\uAE30" })) })] })] }));
}
function SectionHeaderPreview() {
    return (_jsxs(_Fragment, { children: [_jsx(SectionHeaderPlayground, {}), _jsxs("div", { className: "preview-box", style: { marginTop: 24 }, children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Sizes" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 24, width: "100%", maxWidth: 560 }, children: [_jsx(SectionHeader, { size: "lg", title: "\uB300\uC2DC\uBCF4\uB4DC", description: "\uC624\uB298\uC758 \uD575\uC2EC \uC9C0\uD45C\uB97C \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uC138\uC694", trailing: _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uC804\uCCB4\uBCF4\uAE30" }) }), _jsx(SectionHeader, { size: "md", title: "\uCD5C\uADFC \uC8FC\uBB38", description: "\uC9C0\uB09C 7\uC77C\uAC04\uC758 \uC8FC\uBB38 \uB0B4\uC5ED", trailing: _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uB354\uBCF4\uAE30" }) }), _jsx(SectionHeader, { size: "sm", title: "\uC11C\uBE0C \uC139\uC158", description: "\uCE74\uB4DC \uB0B4\uBD80\uC758 \uD558\uC704 \uADF8\uB8F9", trailing: _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uAD00\uB9AC" }) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Title only" }), _jsx("div", { style: { width: "100%", maxWidth: 560 }, children: _jsx(SectionHeader, { title: "\uACF5\uC9C0\uC0AC\uD56D" }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Title + trailing" }), _jsx("div", { style: { width: "100%", maxWidth: 560 }, children: _jsx(SectionHeader, { title: "\uC54C\uB9BC \uC124\uC815", trailing: _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uD3B8\uC9D1" }) }) })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Inside Card" }), _jsx("div", { style: { width: "100%", maxWidth: 560 }, children: _jsxs(Card, { children: [_jsx(SectionHeader, { title: "\uC774\uBC88 \uB2EC \uB9AC\uD3EC\uD2B8", description: "2026\uB144 4\uC6D4 \uAE30\uC900", trailing: _jsx(Button, { variant: "weak-neutral", size: "small", children: "\uB2E4\uC6B4\uB85C\uB4DC" }) }), _jsx("div", { style: { marginTop: 16, color: "var(--color-label-neutral)", fontSize: 15 }, children: "\uCE74\uB4DC \uBCF8\uBB38 \uC601\uC5ED" })] }) })] })] })] }));
}
function CheckboxPreview() {
    const [checked1, setChecked1] = useState(false);
    const [checked2, setChecked2] = useState(true);
    const [items, setItems] = useState([true, false, true]);
    const allChecked = items.every(Boolean);
    const someChecked = items.some(Boolean) && !allChecked;
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Checkbox.Square (Default)" }), _jsxs("div", { className: "preview-row", style: { gap: 24 }, children: [_jsx(Checkbox.Square, { label: "Unchecked", checked: checked1, onChange: setChecked1 }), _jsx(Checkbox.Square, { label: "Checked", checked: checked2, onChange: setChecked2 }), _jsx(Checkbox.Square, { label: "Disabled", disabled: true }), _jsx(Checkbox.Square, { label: "Checked Disabled", checked: true, disabled: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Checkbox.Line" }), _jsxs("div", { className: "preview-row", style: { gap: 24 }, children: [_jsx(Checkbox.Line, { label: "Unchecked" }), _jsx(Checkbox.Line, { label: "Checked", defaultChecked: true }), _jsx(Checkbox.Line, { label: "Disabled", disabled: true }), _jsx(Checkbox.Line, { label: "Checked Disabled", defaultChecked: true, disabled: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Indeterminate (\uC804\uCCB4 \uC120\uD0DD)" }), _jsxs(Checkbox.Group, { gap: "compact", children: [_jsx(Checkbox.Square, { label: "\uC804\uCCB4 \uC120\uD0DD", checked: allChecked, indeterminate: someChecked, onChange: (next) => setItems(items.map(() => next)) }), _jsx(Checkbox.Group, { gap: "compact", style: { paddingLeft: 24 }, children: items.map((v, i) => (_jsx(Checkbox.Square, { label: `항목 ${i + 1}`, checked: v, onChange: (next) => {
                                        const copy = [...items];
                                        copy[i] = next;
                                        setItems(copy);
                                    } }, i))) })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Custom Size (number)" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center", gap: 24 }, children: [_jsx(Checkbox.Square, { size: 32, label: "32px", defaultChecked: true }), _jsx(Checkbox.Square, { size: 24, label: "24px (default)", defaultChecked: true }), _jsx(Checkbox.Square, { size: 20, label: "20px", defaultChecked: true }), _jsx(Checkbox.Square, { size: 16, label: "16px", defaultChecked: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Square vs Line (\uAC19\uC740 size)" }), _jsxs("div", { className: "preview-row", style: { alignItems: "center", gap: 24 }, children: [_jsx(Checkbox.Square, { size: 24, label: "Square 24", defaultChecked: true }), _jsx(Checkbox.Line, { size: 24, label: "Line 24", defaultChecked: true })] }), _jsxs("div", { className: "preview-row", style: { alignItems: "center", gap: 24, marginTop: 8 }, children: [_jsx(Checkbox.Square, { size: 20, label: "Square 20", defaultChecked: true }), _jsx(Checkbox.Line, { size: 20, label: "Line 20", defaultChecked: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Without Label" }), _jsxs("div", { className: "preview-row", style: { gap: 16 }, children: [_jsx(Checkbox.Square, { "aria-label": "\uC120\uD0DD 1" }), _jsx(Checkbox.Square, { "aria-label": "\uC120\uD0DD 2", defaultChecked: true }), _jsx(Checkbox.Square, { "aria-label": "\uBD80\uBD84 \uC120\uD0DD", indeterminate: true })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Gap (CheckboxGroup)" }), _jsxs("div", { style: { display: "flex", gap: 48 }, children: [_jsxs("div", { children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "compact (8px)" }), _jsxs(Checkbox.Group, { gap: "compact", children: [_jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true })] })] }), _jsxs("div", { children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "normal (12px)" }), _jsxs(Checkbox.Group, { gap: "normal", children: [_jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true })] })] }), _jsxs("div", { children: [_jsx("div", { style: { color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }, children: "loose (16px)" }), _jsxs(Checkbox.Group, { gap: "loose", children: [_jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true }), _jsx(Checkbox.Square, { label: "Confirm information", defaultChecked: true })] })] })] })] })] }));
}
function MenuPreview() {
    const [selected1, setSelected1] = useState("all");
    const [selected2, setSelected2] = useState("20");
    const [actionResult, setActionResult] = useState("");
    return (_jsxs("div", { className: "preview-box", children: [_jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Filter (CheckItem)" }), _jsxs("div", { className: "preview-row", children: [_jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsx(Button, { variant: "weak", color: "primary", size: "medium", icon: _jsx(ChevronDown, { size: 16 }), iconPosition: "trailing", children: selected1 === "all" ? "전체 작업자" : selected1 }) }), _jsxs(Menu.Content, { children: [_jsx(Menu.Header, { children: "\uC791\uC5C5\uC790 \uC120\uD0DD" }), _jsx(Menu.CheckItem, { checked: selected1 === "all", onCheckedChange: () => setSelected1("all"), children: "\uC804\uCCB4 \uC791\uC5C5\uC790" }), _jsx(Menu.CheckItem, { checked: selected1 === "최지현", onCheckedChange: () => setSelected1("최지현"), children: "\uCD5C\uC9C0\uD604" }), _jsx(Menu.CheckItem, { checked: selected1 === "송도훈", onCheckedChange: () => setSelected1("송도훈"), children: "\uC1A1\uB3C4\uD6C8" }), _jsx(Menu.CheckItem, { checked: selected1 === "김명철", onCheckedChange: () => setSelected1("김명철"), children: "\uAE40\uBA85\uCCA0" })] })] }), _jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsxs(Button, { variant: "weak-neutral", size: "small", icon: _jsx(ChevronDown, { size: 16 }), iconPosition: "trailing", children: [selected2, "\uAC1C\uC529 \uBCF4\uAE30"] }) }), _jsxs(Menu.Content, { children: [_jsx(Menu.CheckItem, { checked: selected2 === "20", onCheckedChange: () => setSelected2("20"), children: "20\uAC1C\uC529 \uBCF4\uAE30" }), _jsx(Menu.CheckItem, { checked: selected2 === "50", onCheckedChange: () => setSelected2("50"), children: "50\uAC1C\uC529 \uBCF4\uAE30" }), _jsx(Menu.CheckItem, { checked: selected2 === "100", onCheckedChange: () => setSelected2("100"), children: "100\uAC1C\uC529 \uBCF4\uAE30" })] })] })] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Action Items (icon + danger)" }), _jsxs("div", { className: "preview-row", children: [_jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsx(Button, { variant: "fill", color: "primary", size: "medium", children: "\uD074\uB9AD\uD574\uBCF4\uC138\uC694" }) }), _jsxs(Menu.Content, { children: [_jsx(Menu.Header, { children: "\uD56D\uBAA9\uC744 \uC120\uD0DD\uD558\uC138\uC694" }), _jsx(Menu.Item, { icon: _jsx(Pencil, {}), onSelect: () => setActionResult("수정 클릭됨"), children: "\uC218\uC815" }), _jsx(Menu.Item, { icon: _jsx(Copy, {}), onSelect: () => setActionResult("복제 클릭됨"), children: "\uBCF5\uC81C" }), _jsx(Menu.Item, { icon: _jsx(Settings, {}), right: _jsx(ExternalLink, { size: 16 }), onSelect: () => setActionResult("설정 클릭됨"), children: "\uC124\uC815" }), _jsx(Menu.Separator, {}), _jsx(Menu.Item, { icon: _jsx(Trash2, {}), color: "danger", onSelect: () => setActionResult("삭제 클릭됨"), children: "\uC0AD\uC81C" }), _jsx(Menu.Item, { icon: _jsx(Ban, {}), disabled: true, children: "\uBE44\uD65C\uC131 \uD56D\uBAA9" })] })] }), actionResult && (_jsxs("span", { style: { fontSize: 13, color: "var(--color-label-neutral)" }, children: ["\u2192 ", actionResult] }))] })] }), _jsxs("div", { className: "preview-section", children: [_jsx("div", { className: "preview-section-title", children: "Blur Effect" }), _jsx("div", { className: "preview-row", style: {
                            background: "linear-gradient(135deg, #e0f0ff 0%, #f0e6ff 50%, #ffe0f0 100%)",
                            padding: 24,
                            borderRadius: 16,
                        }, children: _jsxs(Menu, { children: [_jsx(Menu.Trigger, { children: _jsx(Button, { variant: "weak-neutral", size: "medium", icon: _jsx(ChevronDown, { size: 16 }), iconPosition: "trailing", children: "\uBE14\uB7EC \uD655\uC778" }) }), _jsxs(Menu.Content, { children: [_jsx(Menu.Header, { children: "\uD3B8\uC9D1" }), _jsx(Menu.Item, { children: "\uCCAB \uBC88\uC9F8 \uBA54\uB274" }), _jsx(Menu.Item, { children: "\uB450 \uBC88\uC9F8 \uBA54\uB274" }), _jsx(Menu.Item, { children: "\uC138 \uBC88\uC9F8 \uBA54\uB274" })] })] }) })] })] }));
}
// --- On this page TOC ---
function useTocTracker(sectionIds) {
    const [activeId, setActiveId] = useState("");
    useEffect(() => {
        if (sectionIds.length === 0)
            return;
        const observer = new IntersectionObserver((entries) => {
            const visible = entries.filter(e => e.isIntersecting);
            if (visible.length > 0) {
                setActiveId(visible[0].target.id);
            }
        }, { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 });
        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el)
                observer.observe(el);
        });
        return () => observer.disconnect();
    }, [sectionIds.join(",")]);
    return activeId;
}
function OnThisPage({ sections }) {
    const activeId = useTocTracker(sections.map(s => s.id));
    return (_jsxs("aside", { className: "toc", children: [_jsx("div", { className: "toc-title", children: "On this page" }), _jsx("nav", { className: "toc-nav", children: sections.map(s => (_jsx("a", { href: `#${s.id}`, className: `toc-link${activeId === s.id ? " toc-link--active" : ""}${s.indent ? " toc-link--indent" : ""}`, onClick: (e) => {
                        e.preventDefault();
                        document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, children: s.label }, s.id))) })] }));
}
// --- Anatomy Diagram (numbered parts) ---
function AnatomyDiagram({ anatomy }) {
    const parts = Object.entries(anatomy);
    return (_jsx("div", { className: "anatomy-diagram", children: _jsx("div", { className: "anatomy-parts", children: parts.map(([name, props], i) => (_jsxs("div", { className: "anatomy-part", children: [_jsx("span", { className: "anatomy-number", children: i + 1 }), _jsxs("div", { className: "anatomy-part-info", children: [_jsx("span", { className: "anatomy-part-name", children: name }), typeof props === "object" && props !== null && (_jsx("span", { className: "anatomy-part-detail", children: Object.entries(props)
                                    .filter(([k]) => k !== "rationale")
                                    .map(([k, v]) => `${k}: ${v}`)
                                    .join(" · ") })), typeof props === "object" && props?.rationale && (_jsx("span", { className: "anatomy-part-rationale", children: props.rationale }))] })] }, name))) }) }));
}
// --- Sizes structured table ---
function SizesTable({ sizes }) {
    const sizeEntries = Object.entries(sizes);
    // Collect all property keys across sizes
    const allKeys = new Set();
    sizeEntries.forEach(([, vals]) => {
        if (typeof vals === "object" && vals !== null) {
            Object.keys(vals).forEach(k => { if (k !== "rationale")
                allKeys.add(k); });
        }
    });
    const keys = Array.from(allKeys);
    function formatValue(v) {
        if (v === undefined || v === null)
            return "—";
        if (typeof v === "object") {
            return Object.entries(v).map(([k2, v2]) => `${k2}: ${v2}`).join(", ");
        }
        return String(v);
    }
    return (_jsxs("table", { className: "token-table sizes-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Size" }), keys.map(k => _jsx("th", { children: k }, k))] }) }), _jsx("tbody", { children: sizeEntries.map(([size, vals]) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("strong", { children: size }) }), keys.map(k => (_jsx("td", { children: _jsx("span", { className: "token-name", children: formatValue(vals?.[k]) }) }, k)))] }, size))) })] }));
}
// --- Do / Don't cards ---
function DosDontsSection({ items }) {
    const dos = items.filter(i => i.type === "do");
    const donts = items.filter(i => i.type === "dont");
    return (_jsxs("div", { className: "dos-donts", children: [dos.length > 0 && (_jsxs("div", { className: "dos-donts-col", children: [_jsx("div", { className: "dos-donts-header dos-donts-header--do", children: "Do" }), dos.map((d, i) => (_jsxs("div", { className: "dos-donts-card dos-donts-card--do", children: [_jsx("span", { className: "dos-donts-icon", children: "\u2713" }), _jsx("span", { children: d.description })] }, i)))] })), donts.length > 0 && (_jsxs("div", { className: "dos-donts-col", children: [_jsx("div", { className: "dos-donts-header dos-donts-header--dont", children: "Don't" }), donts.map((d, i) => (_jsxs("div", { className: "dos-donts-card dos-donts-card--dont", children: [_jsx("span", { className: "dos-donts-icon", children: "\u2717" }), _jsx("span", { children: d.description })] }, i)))] }))] }));
}
// --- Motion section ---
function MotionSection({ motion }) {
    return (_jsx("div", { className: "motion-grid", children: Object.entries(motion).map(([name, m]) => (_jsxs("div", { className: "motion-card", children: [_jsx("div", { className: "motion-card-header", children: name }), _jsxs("div", { className: "motion-card-props", children: [m.scale && _jsxs("div", { children: [_jsx("span", { className: "motion-prop-label", children: "scale:" }), " ", _jsx("span", { className: "token-name", children: m.scale })] }), m.duration && _jsxs("div", { children: [_jsx("span", { className: "motion-prop-label", children: "duration:" }), " ", _jsx("span", { className: "token-name", children: m.duration })] }), m.easing && _jsxs("div", { children: [_jsx("span", { className: "motion-prop-label", children: "easing:" }), " ", _jsx("span", { className: "token-name", children: m.easing })] }), m.type && _jsxs("div", { children: [_jsx("span", { className: "motion-prop-label", children: "type:" }), " ", _jsx("span", { className: "token-name", children: m.type })] })] }), _jsx("div", { className: "motion-card-rationale", children: m.rationale })] }, name))) }));
}
// --- Accessibility section ---
function AccessibilitySection({ acc }) {
    return (_jsx("div", { className: "acc-grid", children: Object.entries(acc).map(([key, val]) => {
            if (typeof val === "string") {
                return (_jsxs("div", { className: "acc-item", children: [_jsx("span", { className: "acc-label", children: key }), _jsx("span", { className: "acc-value", children: val })] }, key));
            }
            if (typeof val === "object" && val !== null) {
                return (_jsxs("div", { className: "acc-item acc-item--nested", children: [_jsx("span", { className: "acc-label", children: key }), _jsx("div", { className: "acc-nested", children: Object.entries(val).map(([k2, v2]) => (_jsxs("div", { className: "acc-nested-row", children: [_jsx("span", { className: "token-name", children: k2 }), _jsx("span", { className: "acc-value", children: String(v2) })] }, k2))) })] }, key));
            }
            return null;
        }) }));
}
// --- Build TOC sections from comp meta ---
function buildTocSections(comp) {
    const sections = [];
    if (comp.anatomy)
        sections.push({ id: "sec-anatomy", label: "Anatomy" });
    sections.push({ id: "sec-preview", label: "Preview" });
    if (comp.variants)
        sections.push({ id: "sec-variants", label: "Variants" });
    if (comp.tokens)
        sections.push({ id: "sec-tokens", label: "Tokens" });
    if (comp.states)
        sections.push({ id: "sec-states", label: "States" });
    if (comp.sizes)
        sections.push({ id: "sec-sizes", label: "Sizes" });
    if (comp.motion)
        sections.push({ id: "sec-motion", label: "Motion" });
    if (comp.usage)
        sections.push({ id: "sec-usage", label: "Usage" });
    if (comp.hierarchy)
        sections.push({ id: "sec-hierarchy", label: "Hierarchy" });
    if (comp.dosDonts)
        sections.push({ id: "sec-dosdont", label: "How to use" });
    if (comp.accessibility)
        sections.push({ id: "sec-accessibility", label: "Accessibility" });
    if (comp.constraints)
        sections.push({ id: "sec-constraints", label: "Constraints" });
    if (comp["sub-components"] || comp.subComponents)
        sections.push({ id: "sec-subcomponents", label: "Sub-components" });
    return sections;
}
function ComponentPage({ comp }) {
    const tocSections = buildTocSections(comp);
    const subs = comp["sub-components"] || comp.subComponents;
    return (_jsxs("div", { className: "component-page-layout", children: [_jsxs("div", { className: "component-page-main", children: [_jsxs("div", { className: "page-header", children: [_jsx("h2", { className: "page-title", children: comp.name }), _jsx("p", { className: "page-desc", children: comp.description }), comp.intent && (_jsxs("div", { className: "page-intent", children: [_jsx("strong", { children: "Intent:" }), " ", comp.intent] }))] }), comp.anatomy && (_jsxs("div", { className: "section", id: "sec-anatomy", children: [_jsx("h3", { className: "section-title", children: "Anatomy" }), _jsx(AnatomyDiagram, { anatomy: comp.anatomy })] })), _jsxs("div", { className: "section", id: "sec-preview", children: [_jsx("h3", { className: "section-title", children: "Preview" }), _jsx(ComponentPreview, { compName: comp.name })] }), comp.variants && (_jsxs("div", { className: "section", id: "sec-variants", children: [_jsx("h3", { className: "section-title", children: "Variants" }), Object.entries(comp.variants).map(([key, variant]) => (_jsxs("div", { className: "subsection", children: [_jsx("h4", { className: "subsection-title", children: key }), variant.description && _jsx("p", { className: "subsection-desc", children: variant.description }), _jsx(TokenTable, { obj: variant.tokens || variant })] }, key)))] })), comp.tokens && (_jsxs("div", { className: "section", id: "sec-tokens", children: [_jsx("h3", { className: "section-title", children: "Tokens" }), Object.entries(comp.tokens).map(([key, tokenGroup]) => (_jsxs("div", { className: "subsection", children: [_jsx("h4", { className: "subsection-title", children: key }), typeof tokenGroup === "object" && tokenGroup !== null && tokenGroup.rationale && (_jsx("p", { className: "subsection-desc", children: tokenGroup.rationale })), _jsx(TokenTable, { obj: typeof tokenGroup === "string" ? { value: tokenGroup } : tokenGroup })] }, key)))] })), comp.states && (_jsxs("div", { className: "section", id: "sec-states", children: [_jsx("h3", { className: "section-title", children: "States" }), Object.entries(comp.states).map(([key, state]) => (_jsxs("div", { className: "subsection", children: [_jsx("h4", { className: "subsection-title", children: key }), _jsx(TokenTable, { obj: state })] }, key)))] })), comp.sizes && (_jsxs("div", { className: "section", id: "sec-sizes", children: [_jsx("h3", { className: "section-title", children: "Sizes" }), _jsx(SizesTable, { sizes: comp.sizes }), _jsx("div", { className: "sizes-rationale-list", children: Object.entries(comp.sizes).map(([size, vals]) => (vals?.rationale && (_jsxs("div", { className: "sizes-rationale", children: [_jsx("strong", { children: size }), " \u2014 ", vals.rationale] }, size)))) })] })), comp.motion && (_jsxs("div", { className: "section", id: "sec-motion", children: [_jsx("h3", { className: "section-title", children: "Motion" }), _jsx(MotionSection, { motion: comp.motion })] })), comp.usage && (_jsxs("div", { className: "section", id: "sec-usage", children: [_jsx("h3", { className: "section-title", children: "Usage" }), _jsx("div", { className: "usage-list", children: comp.usage.map((u, i) => (_jsxs("div", { className: "usage-item", children: [_jsx("h4", { className: "usage-item-title", children: u.title }), _jsx("p", { className: "usage-item-desc", children: u.description })] }, i))) })] })), comp.hierarchy && (_jsxs("div", { className: "section", id: "sec-hierarchy", children: [_jsx("h3", { className: "section-title", children: "Hierarchy" }), _jsx("div", { className: "hierarchy-list", children: comp.hierarchy.map((h, i) => (_jsxs("div", { className: "hierarchy-item", children: [_jsx("span", { className: "hierarchy-level", children: h.level }), _jsx("span", { className: "hierarchy-desc", children: h.description })] }, i))) })] })), comp.dosDonts && (_jsxs("div", { className: "section", id: "sec-dosdont", children: [_jsx("h3", { className: "section-title", children: "How to use" }), _jsx(DosDontsSection, { items: comp.dosDonts })] })), comp.accessibility && (_jsxs("div", { className: "section", id: "sec-accessibility", children: [_jsx("h3", { className: "section-title", children: "Accessibility" }), _jsx(AccessibilitySection, { acc: comp.accessibility })] })), comp.constraints && (_jsxs("div", { className: "section", id: "sec-constraints", children: [_jsx("h3", { className: "section-title", children: "Constraints" }), comp.constraints.map((c, i) => (_jsxs("div", { className: "constraint-card", children: [_jsx("div", { className: "constraint-icon rule", children: "!" }), _jsxs("div", { children: [_jsx("div", { className: "constraint-rule", children: c.rule }), c.rationale && _jsx("div", { className: "constraint-rationale", children: c.rationale })] })] }, i)))] })), subs && (_jsxs("div", { className: "section", id: "sec-subcomponents", children: [_jsx("h3", { className: "section-title", children: "Sub-components" }), Object.entries(subs).map(([key, sub]) => (_jsxs("div", { className: "subsection", children: [_jsx("h4", { className: "subsection-title", children: key }), sub.description && _jsx("p", { className: "subsection-desc", children: sub.description }), _jsx(TokenTable, { obj: sub.tokens || sub })] }, key)))] }))] }), _jsx(OnThisPage, { sections: tocSections })] }));
}
// --- App ---
export function App() {
    const [page, setPage] = useState("overview");
    function navigateTo(id) {
        setPage(id);
        window.scrollTo(0, 0);
    }
    function renderContent() {
        switch (page) {
            case "overview": return _jsx(OverviewPage, {});
            case "colors": return _jsx(ColorsPage, {});
            case "typography": return _jsx(TypographyPage, {});
            case "spacing": return _jsx(SpacingPage, {});
            case "radius": return _jsx(RadiusPage, {});
            case "elevation": return _jsx(ElevationPage, {});
            case "border": return _jsx(BorderPage, {});
            case "constraints": return _jsx(ConstraintsPage, {});
            default: {
                const comp = COMPONENTS.find((c) => slug(c.name) === page);
                if (comp)
                    return _jsx(ComponentPage, { comp: comp });
                return _jsx("div", { children: "Page not found" });
            }
        }
    }
    return (_jsxs(_Fragment, { children: [_jsxs("aside", { className: "sidebar", children: [_jsx("div", { className: "sidebar-header", children: _jsxs("span", { className: "logo", children: ["diit", _jsx("span", { className: "logo-sub", children: "design system" })] }) }), _jsx("nav", { className: "sidebar-nav", children: NAV.map((group) => (_jsxs("div", { children: [_jsx("div", { className: "nav-section", children: group.section }), group.items.map((item) => (_jsx("button", { className: `nav-item ${page === item.id ? "active" : ""}`, onClick: () => navigateTo(item.id), children: item.label }, item.id)))] }, group.section))) })] }), _jsx("main", { className: "main", children: _jsx("div", { className: "main-content", children: renderContent() }) })] }));
}
