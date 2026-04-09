import { useState, useEffect, useRef } from "react";
import { COMPONENTS, slug } from "./data/components";
import {
  RAW_COLORS,
  SEMANTIC_COLORS,
  SEMANTIC_TYPOGRAPHY,
  SEMANTIC_SPACING,
  SEMANTIC_RADIUS,
  SEMANTIC_ELEVATION,
  SEMANTIC_BORDER,
  CONSTRAINTS,
} from "./data/tokens";
import { Button, IconButton, Input, InputClearable, InputPassword, Menu, Badge, BadgeGroup, Checkbox, Card, StatItem, SegmentedControl } from "@dds/components";
import { Pencil, Copy, Trash2, Ban, ChevronDown, Settings, ExternalLink } from "lucide-react";

// --- Helpers ---
function hexToRgb(hex: string) {
  if (!hex || hex === "transparent") return "0,0,0";
  hex = hex.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `${r},${g},${b}`;
}

function capitalize(s: string) {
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
function TokenTable({ obj }: { obj: any }) {
  const rows: [string, string][] = [];
  function walk(o: any, prefix: string) {
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === "string") {
        rows.push([prefix ? `${prefix}.${k}` : k, v]);
      } else if (typeof v === "number") {
        rows.push([prefix ? `${prefix}.${k}` : k, String(v)]);
      } else if (typeof v === "object" && v !== null && !Array.isArray(v)) {
        const val = v as Record<string, any>;
        if (val.base || val.width || val.fontSize) {
          rows.push([prefix ? `${prefix}.${k}` : k, JSON.stringify(v)]);
        } else {
          walk(v, prefix ? `${prefix}.${k}` : k);
        }
      }
    }
  }
  walk(obj, "");
  if (rows.length === 0) return null;
  return (
    <table className="token-table">
      <thead>
        <tr>
          <th>Property</th>
          <th>Token / Value</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i}>
            <td>{k}</td>
            <td>
              <span className="token-name">{v}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// --- Anatomy tree ---
function AnatomyTree({ obj, depth = 0 }: { obj: any; depth?: number }) {
  return (
    <>
      {Object.entries(obj).map(([k, v]) => {
        if (typeof v === "object" && v !== null && !Array.isArray(v)) {
          return (
            <span key={k}>
              <span className="indent" style={{ paddingLeft: depth * 20 }}>
                <span className="key">{k}</span>
              </span>
              <AnatomyTree obj={v} depth={depth + 1} />
            </span>
          );
        }
        return (
          <span
            key={k}
            className="indent"
            style={{ paddingLeft: depth * 20 }}
          >
            <span className="key">{k}:</span>{" "}
            <span className="val">{JSON.stringify(v)}</span>
          </span>
        );
      })}
    </>
  );
}

// --- Pages ---

function OverviewPage() {
  const compCount = COMPONENTS.length;
  const colorCount = Object.values(RAW_COLORS).reduce(
    (a, p) => a + Object.keys(p).length,
    0
  );
  const tokenCount = Object.values(SEMANTIC_COLORS).reduce((a: number, cat: any) => {
    if (cat.tokens) return a + cat.tokens.length;
    return a;
  }, 0);
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">diit Design System</h2>
        <p className="page-desc">
          의도(intent) 우선 디자인시스템. 값보다 역할이 먼저, 역할에서 제약을 도출하고, 제약을 통과하는 값만 사용한다.
        </p>
      </div>
      <div className="overview-grid">
        <div className="overview-card"><h3>Raw Colors</h3><div className="value">{colorCount}</div></div>
        <div className="overview-card"><h3>Semantic Color Tokens</h3><div className="value">{tokenCount}</div></div>
        <div className="overview-card"><h3>Typography Roles</h3><div className="value">{Object.keys(SEMANTIC_TYPOGRAPHY.roles).length} x 5 weights</div></div>
        <div className="overview-card"><h3>Components</h3><div className="value">{compCount}</div></div>
      </div>
      <div className="section">
        <h3 className="section-title">Token Structure</h3>
        <div className="anatomy-tree">
          <span className="key">{"{"}</span><br />
          <span className="indent" style={{ paddingLeft: 20 }}><span className="key">"value"</span>: <span className="val">"#0090FF"</span>,</span>
          <span className="indent" style={{ paddingLeft: 20 }}><span className="key">"role"</span>: <span className="val">"action.primary"</span>,</span>
          <span className="indent" style={{ paddingLeft: 20 }}><span className="key">"rationale"</span>: <span className="val">"high-weight CTA, Blue 계열 브랜드 컬러"</span>,</span>
          <span className="indent" style={{ paddingLeft: 20 }}><span className="key">"constraints"</span>: {"{ ... }"},</span>
          <span className="indent" style={{ paddingLeft: 20 }}><span className="key">"palette_source"</span>: <span className="val">"blue-8"</span></span>
          <span className="key">{"}"}</span>
        </div>
      </div>
    </>
  );
}

function ColorsPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Colors</h2>
        <p className="page-desc">11개 팔레트 x 12스텝 원본 컬러와 의도 기반 시멘틱 토큰</p>
      </div>
      <div className="section">
        <h3 className="section-title">Raw Palette</h3>
        {Object.entries(RAW_COLORS).map(([name, steps]) => (
          <div className="palette-row" key={name}>
            <div className="palette-name">{name}</div>
            <div className="palette-grid">
              {Object.entries(steps).map(([step, hex]) => (
                <div key={step} className="palette-cell" style={{ background: hex }} title={`${name}-${step}: ${hex}`} />
              ))}
            </div>
            <div className="palette-grid">
              {Object.keys(steps).map((s) => (
                <div key={s} className="palette-label">{s}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="section">
        <h3 className="section-title">Semantic Tokens</h3>
        {Object.entries(SEMANTIC_COLORS).map(([category, data]: [string, any]) => {
          if (!data.tokens) return null;
          return (
            <div className="subsection" key={category}>
              <h4 className="subsection-title">{capitalize(category)}</h4>
              <table className="token-table">
                <thead><tr><th>Token</th><th>Value</th><th>Rationale</th></tr></thead>
                <tbody>
                  {data.tokens.map((t: any) => {
                    const color = t.value.base;
                    const opacity = t.value.opacity;
                    const bg = opacity < 1 ? `rgba(${hexToRgb(color)},${opacity})` : color;
                    return (
                      <tr key={t.name}>
                        <td><span className="token-name">{t.name}</span></td>
                        <td>
                          <div className="swatch-row">
                            <span className="swatch" style={{ background: bg }} />
                            <span className="token-value">{color} {opacity < 1 ? `@ ${Math.round(opacity * 100)}%` : ""}</span>
                          </div>
                        </td>
                        <td style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>{t.rationale || ""}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </>
  );
}

function TypographyPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Typography</h2>
        <p className="page-desc">Pretendard · 10 역할 x 5 weight = 50개 시멘틱 토큰</p>
      </div>
      <div className="section">
        <h3 className="section-title">Roles</h3>
        {Object.entries(SEMANTIC_TYPOGRAPHY.roles).map(([role, data]: [string, any]) => {
          const dt = data.tokens[data.defaultWeight];
          const v = dt.value;
          return (
            <div className="typo-preview" key={role}>
              <div style={{ fontSize: v.fontSize, lineHeight: `${v.lineHeight}px`, fontWeight: v.fontWeight }}>
                {role} — 다람쥐 헌 쳇바퀴에 타고파
              </div>
              <div className="typo-meta">
                {v.fontSize}px / {v.lineHeight}px · {data.defaultWeight} ({v.fontWeight}) · {dt.rationale || ""}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function SpacingPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Spacing</h2>
        <p className="page-desc">4px 기반 스페이싱 스케일</p>
      </div>
      <div className="section">
        <h3 className="section-title">Visual Scale</h3>
        <div className="spacing-visual">
          {SEMANTIC_SPACING.tokens.map((t: any) => (
            <div className="spacing-item" key={t.name}>
              <div className="spacing-bar" style={{ height: Math.max(t.value, 2) }} />
              <div className="spacing-label">{t.value}</div>
              <div className="spacing-name">{t.name.replace("spacing.", "")}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <h3 className="section-title">Tokens</h3>
        <table className="token-table">
          <thead><tr><th>Token</th><th>Value</th><th>Rationale</th></tr></thead>
          <tbody>
            {SEMANTIC_SPACING.tokens.map((t: any) => (
              <tr key={t.name}>
                <td><span className="token-name">{t.name}</span></td>
                <td>{t.value}px</td>
                <td style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>{t.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function RadiusPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Radius</h2>
        <p className="page-desc">7단계 코너 라운드 스케일</p>
      </div>
      <div className="section">
        <h3 className="section-title">Visual Scale</h3>
        <div className="radius-visual">
          {SEMANTIC_RADIUS.tokens.map((t: any) => (
            <div className="radius-item" key={t.name}>
              <div className="radius-box" style={{ borderRadius: t.value === 9999 ? "50%" : t.value }} />
              <div className="spacing-label">{t.value === 9999 ? "full" : `${t.value}px`}</div>
              <div className="spacing-name">{t.name.replace("radius.", "")}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ElevationPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Elevation</h2>
        <p className="page-desc">Apple HIG 기반 6단계 그림자. 다중 레이어로 자연스러운 깊이감</p>
      </div>
      <div className="section">
        <h3 className="section-title">Visual Scale</h3>
        <div className="elevation-visual">
          {SEMANTIC_ELEVATION.tokens.map((t: any) => {
            const shadow = t.value.shadows.length > 0
              ? t.value.shadows.map((s: any) => `${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px rgba(${hexToRgb(s.color)},${s.opacity})`).join(", ")
              : "none";
            return (
              <div className="elevation-item" key={t.name}>
                <div className="elevation-box" style={{ boxShadow: shadow }}>
                  {t.name.replace("elevation.", "")}
                </div>
                <div className="spacing-name">{t.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function BorderPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Border</h2>
        <p className="page-desc">5단계 보더 두께</p>
      </div>
      <div className="section">
        <table className="token-table">
          <thead><tr><th>Token</th><th>Preview</th><th>Rationale</th></tr></thead>
          <tbody>
            {SEMANTIC_BORDER.tokens.filter((t: any) => t.value.width > 0).map((t: any) => (
              <tr key={t.name}>
                <td><span className="token-name">{t.name}</span></td>
                <td>
                  <div style={{ width: 80, height: 0, borderTop: `${t.value.width}px ${t.value.style} var(--color-label-alternative)`, margin: "8px 0" }} />
                  {t.value.width}px {t.value.style}
                </td>
                <td style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>{t.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ConstraintsPage() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Constraints</h2>
        <p className="page-desc">토큰 사용 규칙 엔진 — {CONSTRAINTS.rules.length}개 규칙</p>
      </div>
      <div className="section">
        {CONSTRAINTS.rules.map((r: any, i: number) => (
          <div className="constraint-card" key={i}>
            <div className={`constraint-icon ${r.severity === "error" ? "rule" : "info"}`}>
              {r.severity === "error" ? "!" : "i"}
            </div>
            <div>
              <div className="constraint-rule">{r.description}</div>
              <div className="constraint-rationale">{r.rationale}</div>
              <div style={{ marginTop: 6 }}>
                <span className="token-name">
                  {Array.isArray(r.target) ? r.target.join(", ") : r.target}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// --- Input Playground ---

function PlaygroundRadio({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="pg-control">
      <div className="pg-control__label">{label}</div>
      {options.map((opt) => (
        <label key={opt.value} className="pg-control__option">
          <input
            type="radio"
            name={label}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </div>
  );
}

function PlaygroundToggle({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="pg-control__option">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

function InputPlayground() {
  const [variant, setVariant] = useState<"box" | "line" | "hero">("box");
  const [size, setSize] = useState<"small" | "medium" | "large">("large");
  const [state, setState] = useState<"default" | "error" | "disabled" | "readOnly">("default");
  const [labelPos, setLabelPos] = useState<"outside" | "floating">("outside");
  const [showLabel, setShowLabel] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [showCount, setShowCount] = useState(false);
  const [showPrefix, setShowPrefix] = useState(false);
  const [showSuffix, setShowSuffix] = useState(false);
  const [inputType, setInputType] = useState<"default" | "clearable" | "password">("default");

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
  } as any;

  const renderInput = () => {
    if (inputType === "clearable") return <InputClearable {...commonProps} onClear={() => {}} />;
    if (inputType === "password") return <InputPassword {...commonProps} />;
    return <Input {...commonProps} />;
  };

  return (
    <div className="playground">
      <div className="playground__preview">
        <div style={{ width: "100%", maxWidth: variant === "hero" ? 480 : 360 }}>
          {renderInput()}
        </div>
      </div>
      <div className="playground__controls">
        <PlaygroundRadio
          label="Variant"
          value={variant}
          options={[
            { label: "Box", value: "box" },
            { label: "Line", value: "line" },
            { label: "Hero", value: "hero" },
          ]}
          onChange={(v) => setVariant(v as any)}
        />
        {variant !== "hero" && (
          <PlaygroundRadio
            label="Size"
            value={size}
            options={[
              { label: "Large", value: "large" },
              { label: "Medium", value: "medium" },
              { label: "Small", value: "small" },
            ]}
            onChange={(v) => setSize(v as any)}
          />
        )}
        <PlaygroundRadio
          label="State"
          value={state}
          options={[
            { label: "Default", value: "default" },
            { label: "Error", value: "error" },
            { label: "Disabled", value: "disabled" },
            { label: "ReadOnly", value: "readOnly" },
          ]}
          onChange={(v) => setState(v as any)}
        />
        <PlaygroundRadio
          label="Type"
          value={inputType}
          options={[
            { label: "Default", value: "default" },
            { label: "Clearable", value: "clearable" },
            { label: "Password", value: "password" },
          ]}
          onChange={(v) => setInputType(v as any)}
        />
        {variant !== "line" && (
          <PlaygroundRadio
            label="Label Position"
            value={labelPos}
            options={[
              { label: "Outside", value: "outside" },
              { label: "Floating", value: "floating" },
            ]}
            onChange={(v) => setLabelPos(v as any)}
          />
        )}
        <div className="pg-control">
          <div className="pg-control__label">Options</div>
          <PlaygroundToggle label="Label" checked={showLabel} onChange={setShowLabel} />
          <PlaygroundToggle label="Helper Text" checked={showHelper} onChange={setShowHelper} />
          <PlaygroundToggle label="Counter" checked={showCount} onChange={setShowCount} />
          <PlaygroundToggle label="Prefix (₩)" checked={showPrefix} onChange={setShowPrefix} />
          <PlaygroundToggle label="Suffix (원)" checked={showSuffix} onChange={setShowSuffix} />
        </div>
      </div>
    </div>
  );
}

function CardPlayground() {
  const [variant, setVariant] = useState<"outlined" | "elevated" | "surface" | "filled" | "glass">("outlined");
  const [size, setSize] = useState<"large" | "medium" | "small">("medium");
  const [titleSize, setTitleSize] = useState<"lg" | "md" | "sm">("md");
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(false);
  const [showAction, setShowAction] = useState(false);
  const [noPadding, setNoPadding] = useState(false);

  return (
    <div className="playground">
      <div className="playground__preview" style={variant === "glass" || variant === "surface" ? { background: "var(--color-background-normal)" } : undefined}>
        <div style={{ width: "100%", maxWidth: 480 }}>
          <Card
            variant={variant}
            size={size}
            titleSize={titleSize}
            title={showTitle ? "카드 제목" : undefined}
            description={showDescription ? "카드에 대한 부연 설명 텍스트입니다" : undefined}
            action={showAction ? <Button variant="weak-neutral" size="small">Action</Button> : undefined}
            noPadding={noPadding}
          >
            <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", padding: noPadding ? "var(--spacing-16)" : undefined }}>
              콘텐츠 영역
            </div>
          </Card>
        </div>
      </div>
      <div className="playground__controls">
        <PlaygroundRadio
          label="Variant"
          value={variant}
          options={[
            { label: "Outlined", value: "outlined" },
            { label: "Elevated", value: "elevated" },
            { label: "Surface", value: "surface" },
            { label: "Filled", value: "filled" },
            { label: "Glass", value: "glass" },
          ]}
          onChange={(v) => setVariant(v as any)}
        />
        <PlaygroundRadio
          label="Size"
          value={size}
          options={[
            { label: "Large", value: "large" },
            { label: "Medium", value: "medium" },
            { label: "Small", value: "small" },
          ]}
          onChange={(v) => setSize(v as any)}
        />
        <PlaygroundRadio
          label="Title Size"
          value={titleSize}
          options={[
            { label: "Large", value: "lg" },
            { label: "Medium", value: "md" },
            { label: "Small", value: "sm" },
          ]}
          onChange={(v) => setTitleSize(v as any)}
        />
        <div className="pg-control">
          <div className="pg-control__label">Options</div>
          <Checkbox.Square size={18} label="Title" checked={showTitle} onChange={setShowTitle} />
          <Checkbox.Square size={18} label="Description" checked={showDescription} onChange={setShowDescription} />
          <Checkbox.Square size={18} label="Action" checked={showAction} onChange={setShowAction} />
          <Checkbox.Square size={18} label="No Padding" checked={noPadding} onChange={setNoPadding} />
        </div>
      </div>
    </div>
  );
}

function SegmentedControlPreview() {
  const [val1, setVal1] = useState("item1");
  const [val2, setVal2] = useState("item1");
  const [val3, setVal3] = useState("item1");
  const [val4, setVal4] = useState("item1");

  return (
    <div className="preview-box">
      <div className="preview-section">
        <div className="preview-section-title">Small (default)</div>
        <SegmentedControl size="small" value={val1} onChange={setVal1}>
          <SegmentedControl.Item value="item1">아이템1</SegmentedControl.Item>
          <SegmentedControl.Item value="item2">아이템2</SegmentedControl.Item>
          <SegmentedControl.Item value="item3">아이템3</SegmentedControl.Item>
        </SegmentedControl>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Large</div>
        <SegmentedControl size="large" value={val2} onChange={setVal2}>
          <SegmentedControl.Item value="item1">아이템1</SegmentedControl.Item>
          <SegmentedControl.Item value="item2">아이템2</SegmentedControl.Item>
          <SegmentedControl.Item value="item3">아이템3</SegmentedControl.Item>
        </SegmentedControl>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Fixed alignment (동일 너비)</div>
        <div style={{ width: 320 }}>
          <SegmentedControl size="small" alignment="fixed" value={val3} onChange={setVal3} style={{ width: "100%" }}>
            <SegmentedControl.Item value="item1">일간</SegmentedControl.Item>
            <SegmentedControl.Item value="item2">주간</SegmentedControl.Item>
            <SegmentedControl.Item value="item3">월간</SegmentedControl.Item>
          </SegmentedControl>
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Fluid alignment (스크롤)</div>
        <div style={{ width: 320 }}>
          <SegmentedControl size="small" alignment="fluid" value={val4} onChange={setVal4} style={{ width: "100%" }}>
            <SegmentedControl.Item value="item1">아이템1</SegmentedControl.Item>
            <SegmentedControl.Item value="item2">아이템2</SegmentedControl.Item>
            <SegmentedControl.Item value="item3">아이템3</SegmentedControl.Item>
            <SegmentedControl.Item value="item4">아이템4</SegmentedControl.Item>
            <SegmentedControl.Item value="item5">아이템5</SegmentedControl.Item>
            <SegmentedControl.Item value="item6">아이템6</SegmentedControl.Item>
            <SegmentedControl.Item value="item7">아이템7</SegmentedControl.Item>
            <SegmentedControl.Item value="item8">아이템8</SegmentedControl.Item>
            <SegmentedControl.Item value="item9">아이템9</SegmentedControl.Item>
            <SegmentedControl.Item value="item10">아이템10</SegmentedControl.Item>
          </SegmentedControl>
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Disabled</div>
        <SegmentedControl size="small" defaultValue="item1" disabled>
          <SegmentedControl.Item value="item1">아이템1</SegmentedControl.Item>
          <SegmentedControl.Item value="item2">아이템2</SegmentedControl.Item>
          <SegmentedControl.Item value="item3">아이템3</SegmentedControl.Item>
        </SegmentedControl>
      </div>
    </div>
  );
}

function StatItemPlayground() {
  const [size, setSize] = useState<"lg" | "md" | "sm">("lg");
  const [badgePos, setBadgePos] = useState<"inline" | "end">("inline");
  const [showUnit, setShowUnit] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [showDescription, setShowDescription] = useState(true);

  return (
    <div className="playground">
      <div className="playground__preview">
        <div style={{ width: "100%", maxWidth: 480 }}>
          <StatItem
            size={size}
            label="재제작율"
            value="12.5"
            unit={showUnit ? "%" : undefined}
            badge={showBadge ? <Badge variant="weak" color="success" size="small">안정</Badge> : undefined}
            badgePosition={badgePos}
            description={showDescription ? "전체 32건 중 4건" : undefined}
          />
        </div>
      </div>
      <div className="playground__controls">
        <PlaygroundRadio
          label="Size"
          value={size}
          options={[
            { label: "Large", value: "lg" },
            { label: "Medium", value: "md" },
            { label: "Small", value: "sm" },
          ]}
          onChange={(v) => setSize(v as any)}
        />
        <PlaygroundRadio
          label="Badge Position"
          value={badgePos}
          options={[
            { label: "Inline", value: "inline" },
            { label: "End", value: "end" },
          ]}
          onChange={(v) => setBadgePos(v as any)}
        />
        <div className="pg-control">
          <div className="pg-control__label">Options</div>
          <Checkbox.Square size={18} label="Unit" checked={showUnit} onChange={setShowUnit} />
          <Checkbox.Square size={18} label="Badge" checked={showBadge} onChange={setShowBadge} />
          <Checkbox.Square size={18} label="Description" checked={showDescription} onChange={setShowDescription} />
        </div>
      </div>
    </div>
  );
}

// --- Component Page with REAL component previews ---

function ComponentPreview({ compName }: { compName: string }) {
  const id = slug(compName);

  if (id === "button") {
    return (
      <div className="preview-box">
        <div className="preview-section">
          <div className="preview-section-title">Fill</div>
          <div className="preview-row">
            <Button variant="fill" color="primary" size="large">Primary</Button>
            <Button variant="fill" color="danger" size="large">Danger</Button>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Weak</div>
          <div className="preview-row">
            <Button variant="weak" color="primary" size="large">Primary</Button>
            <Button variant="weak" color="danger" size="large">Danger</Button>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Weak Neutral</div>
          <div className="preview-row">
            <Button variant="weak-neutral" size="large">Neutral</Button>
            <Button variant="weak-neutral" size="large" disabled>Disabled</Button>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Sizes</div>
          <div className="preview-row" style={{ alignItems: "flex-end" }}>
            <Button variant="fill" color="primary" size="xlarge">XLarge</Button>
            <Button variant="fill" color="primary" size="large">Large</Button>
            <Button variant="fill" color="primary" size="medium">Medium</Button>
            <Button variant="fill" color="primary" size="small">Small</Button>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">States</div>
          <div className="preview-row">
            <Button variant="fill" color="primary" size="large">Default</Button>
            <Button variant="fill" color="primary" size="large" disabled>Disabled</Button>
            <Button variant="fill" color="primary" size="large" loading>Loading</Button>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Pairs</div>
          <div className="preview-row">
            <Button variant="fill" color="primary" size="large">확인</Button>
            <Button variant="weak" color="primary" size="large">취소</Button>
          </div>
          <div className="preview-row" style={{ marginTop: 4 }}>
            <Button variant="fill" color="danger" size="large">삭제</Button>
            <Button variant="weak" color="danger" size="large">취소</Button>
          </div>
        </div>
      </div>
    );
  }

  if (id === "icon-button") {
    const PlaceholderIcon = ({ size = 20 }: { size?: number }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
    const CloseIcon = ({ size = 20 }: { size?: number }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6L6 18M6 6l12 12" />
      </svg>
    );
    const MoreIcon = ({ size = 20 }: { size?: number }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
      </svg>
    );
    return (
      <div className="preview-box">
        <div className="preview-section">
          <div className="preview-section-title">Variants</div>
          <div className="preview-row">
            <IconButton variant="solid" icon={<PlaceholderIcon />} aria-label="추가" />
            <IconButton variant="weak" icon={<PlaceholderIcon />} aria-label="추가" />
            <IconButton variant="weak-neutral" icon={<PlaceholderIcon />} aria-label="추가" />
            <IconButton variant="outline" icon={<PlaceholderIcon />} aria-label="추가" />
            <IconButton variant="ghost" icon={<PlaceholderIcon />} aria-label="추가" />
          </div>
          <div className="preview-row" style={{ marginTop: 4 }}>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>solid</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>weak</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>weak-neutral</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>outline</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>ghost</span>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Sizes</div>
          <div className="preview-row" style={{ alignItems: "center" }}>
            <IconButton variant="outline" size="large" icon={<PlaceholderIcon size={24} />} aria-label="추가 (large)" />
            <IconButton variant="outline" size="medium" icon={<PlaceholderIcon size={20} />} aria-label="추가 (medium)" />
            <IconButton variant="outline" size="small" icon={<PlaceholderIcon size={16} />} aria-label="추가 (small)" />
          </div>
          <div className="preview-row" style={{ marginTop: 4 }}>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>large (48)</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>medium (40)</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>small (32)</span>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">States</div>
          <div className="preview-row">
            <IconButton variant="solid" icon={<PlaceholderIcon />} aria-label="기본" />
            <IconButton variant="solid" icon={<PlaceholderIcon />} aria-label="비활성" disabled />
            <IconButton variant="ghost" icon={<PlaceholderIcon />} aria-label="기본" />
            <IconButton variant="ghost" icon={<PlaceholderIcon />} aria-label="비활성" disabled />
          </div>
          <div className="preview-row" style={{ marginTop: 4 }}>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>solid</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>solid disabled</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>ghost</span>
            <span style={{ fontSize: 12, color: "var(--color-label-neutral)" }}>ghost disabled</span>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Use Cases</div>
          <div className="preview-row">
            <IconButton variant="ghost" icon={<CloseIcon />} aria-label="닫기" />
            <IconButton variant="ghost" icon={<MoreIcon />} aria-label="더보기" />
            <IconButton variant="outline" icon={<PlaceholderIcon />} aria-label="추가" />
            <IconButton variant="solid" icon={<PlaceholderIcon />} aria-label="새로 만들기" />
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">src (URL)</div>
          <div className="preview-row">
            <IconButton src="https://static.toss.im/icons/svg/icon-search-bold-mono.svg" variant="ghost" aria-label="검색하기" />
            <IconButton src="https://static.toss.im/icons/svg/icon-line-three-mono.svg" variant="ghost" aria-label="메뉴 열기" />
            <IconButton src="https://static.toss.im/icons/svg/icon-alarm-mono.svg" variant="ghost" aria-label="알림 열기" />
            <IconButton src="https://static.toss.im/icons/svg/icon-setting-mono.svg" variant="ghost" aria-label="설정 열기" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "input") {
    return (
      <>
        <InputPlayground />
        <div className="preview-box" style={{ marginTop: 24 }}>
          <div className="preview-section">
            <div className="preview-section-title">Variants</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 360 }}>
              <Input variant="box" label="Box" placeholder="이름을 입력하세요" />
              <Input variant="line" label="Line" placeholder="이름을 입력하세요" />
            </div>
            <div style={{ maxWidth: 480, marginTop: 20 }}>
              <Input variant="hero" placeholder="검색어를 입력하세요" />
            </div>
          </div>
          <div className="preview-section">
            <div className="preview-section-title">States</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 360 }}>
              <Input variant="box" label="에러" placeholder="이메일" hasError errorMessage="올바른 이메일 형식이 아닙니다" />
              <Input variant="box" label="비활성" placeholder="입력 불가" disabled />
              <Input variant="box" label="읽기 전용" value="수정 불가 텍스트" readOnly />
            </div>
          </div>
          <div className="preview-section">
            <div className="preview-section-title">Sub-components</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 360 }}>
              <InputClearable variant="box" label="Clearable" defaultValue="test@company.com" onClear={() => {}} />
              <InputPassword variant="box" label="Password" placeholder="비밀번호를 입력하세요" />
            </div>
          </div>
          <div className="preview-section">
            <div className="preview-section-title">Features</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 360 }}>
              <Input variant="box" label="이름" labelPosition="floating" />
              <Input variant="box" prefix="₩" suffix="원" placeholder="금액 입력" />
              <Input variant="box" label="자기소개" placeholder="자기소개를 입력하세요" showCount maxLength={100} helperText="간단하게 작성해주세요" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (id === "menu") {
    return <MenuPreview />;
  }

  if (id === "badge") {
    const colors = ["neutral", "primary", "error", "success", "warning"] as const;
    const CircleIcon = () => (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <circle cx="6" cy="6" r="4" />
      </svg>
    );
    return (
      <div className="preview-box">
        <div className="preview-section">
          <div className="preview-section-title">SOLID</div>
          <div className="preview-row">
            {colors.map(c => <Badge key={c} variant="solid" color={c}>{c}</Badge>)}
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">WEAK</div>
          <div className="preview-row">
            {colors.map(c => <Badge key={c} variant="weak" color={c}>{c}</Badge>)}
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">OUTLINED</div>
          <div className="preview-row">
            {colors.map(c => <Badge key={c} variant="outlined" color={c}>{c}</Badge>)}
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">SIZES</div>
          <div className="preview-row" style={{ alignItems: "center" }}>
            <Badge variant="weak" color="primary" size="medium">Medium</Badge>
            <Badge variant="weak" color="primary" size="small">Small</Badge>
            <Badge variant="weak" color="primary" size="xsmall">XSmall</Badge>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">WITH ICON</div>
          <div className="preview-row">
            <Badge variant="weak" color="success" icon={<CircleIcon />}>활성</Badge>
            <Badge variant="solid" color="error" icon={<CircleIcon />}>긴급</Badge>
            <Badge variant="outlined" color="primary" icon={<CircleIcon />}>정보</Badge>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">HIERARCHY</div>
          <div className="preview-row">
            <Badge variant="solid" color="primary">Level 4</Badge>
            <Badge variant="weak" color="primary">Level 3</Badge>
            <Badge variant="weak" color="neutral">Level 2</Badge>
            <Badge variant="outlined" color="neutral">Level 1</Badge>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">BADGE GROUP (gap: medium 8px, small/xsmall 6px)</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <BadgeGroup size="medium">
              <Badge variant="weak" color="primary">디자인</Badge>
              <Badge variant="weak" color="success">완료</Badge>
              <Badge variant="weak" color="warning">리뷰 대기</Badge>
              <Badge variant="outlined" color="neutral">v2.1</Badge>
            </BadgeGroup>
            <BadgeGroup size="small">
              <Badge variant="weak" color="primary" size="small">React</Badge>
              <Badge variant="weak" color="success" size="small">TypeScript</Badge>
              <Badge variant="outlined" color="neutral" size="small">CSS</Badge>
            </BadgeGroup>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">COLOR CUSTOMIZE</div>
          <div className="preview-row">
            <Badge variant="solid" style={{ "--dds-badge-bg": "#7C60D7", "--dds-badge-color": "#fff" } as React.CSSProperties}>Custom Solid</Badge>
            <Badge variant="weak" style={{ "--dds-badge-bg": "#F9F0FB", "--dds-badge-color": "#9C3EBB" } as React.CSSProperties}>Custom Weak</Badge>
            <Badge variant="outlined" style={{ "--dds-badge-color": "#F57800", "--dds-badge-border": "#F57800" } as React.CSSProperties}>Custom Outlined</Badge>
          </div>
        </div>
      </div>
    );
  }

  if (id === "checkbox") {
    return <CheckboxPreview />;
  }

  if (id === "card") {
    return (
      <>
      <CardPlayground />
      <div className="preview-box" style={{ marginTop: 24 }}>
        <div className="preview-section">
          <div className="preview-section-title">Variants</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card variant="outlined">
              <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }}>
                <strong>Outlined</strong> — 테두리로 영역 구분
              </div>
            </Card>
            <Card variant="elevated">
              <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }}>
                <strong>Elevated</strong> — 그림자로 부유감 표현
              </div>
            </Card>
            <div style={{ padding: 16, borderRadius: 16, background: "var(--color-background-normal)" }}>
              <Card variant="surface">
                <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }}>
                  <strong>Surface</strong> — 흰 면만으로 영역 구분
                </div>
              </Card>
            </div>
            <Card variant="filled">
              <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }}>
                <strong>Filled</strong> — 배경 채움으로 영역 구분
              </div>
            </Card>
            <div style={{ padding: 16, borderRadius: 16, background: "linear-gradient(135deg, var(--color-primary-normal) 0%, var(--color-accent-purple) 100%)" }}>
              <Card variant="glass">
                <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)" }}>
                  <strong>Glass</strong> — 반투명 블러 효과
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Header</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card variant="outlined" title="카드 제목" titleSize="lg" description="titleSize lg — sub-body.lg.semibold (18px)" />
            <Card variant="outlined" title="카드 제목" titleSize="md" description="titleSize md — body.sm.medium (15px, 기본값)" />
            <Card variant="outlined" title="카드 제목" titleSize="sm" description="titleSize sm — caption.md.medium (13px)" />
            <Card variant="outlined" title="카드 제목" description="부연 설명 텍스트" action={<Button variant="weak-neutral" size="small">Action</Button>}>
              <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>title + description + action</div>
            </Card>
            <Card variant="outlined" header={<div style={{ color: "var(--color-primary-normal)", fontSize: "var(--font-body-sm-size)", fontWeight: "var(--font-weight-medium)" }}>Custom Header Slot</div>}>
              <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>header slot으로 커스텀 헤더</div>
            </Card>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Sizes</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card variant="outlined" size="large">
              <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>Large — padding 20, radius 20</div>
            </Card>
            <Card variant="outlined" size="medium">
              <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>Medium — padding 16, radius 16</div>
            </Card>
            <Card variant="outlined" size="small">
              <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>Small — padding 12, radius 12</div>
            </Card>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Nested Card</div>
          <Card variant="outlined" size="large">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-body-sm-size)", fontWeight: "var(--font-weight-medium)" }}>Outer Card (outlined)</div>
              <Card variant="filled" size="small">
                <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)" }}>Inner Card (filled)</div>
              </Card>
            </div>
          </Card>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Stat Group Example</div>
          <Card variant="outlined" size="large" noPadding>
            <div style={{ display: "flex", alignItems: "stretch" }}>
              <div style={{ flex: 1, padding: "var(--spacing-24)" }}>
                <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>Total</div>
                <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }}>128</div>
              </div>
              <div style={{ width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" }} />
              <div style={{ flex: 1, padding: "var(--spacing-24)" }}>
                <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>Active</div>
                <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }}>42</div>
              </div>
              <div style={{ width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" }} />
              <div style={{ flex: 1, padding: "var(--spacing-24)" }}>
                <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>Rate</div>
                <div style={{ color: "var(--color-label-normal)", fontSize: "var(--font-heading-md-size)", fontWeight: "var(--font-weight-bold)" }}>32.8%</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
      </>
    );
  }

  if (id === "stat-item") {
    return (
      <>
      <StatItemPlayground />
      <div className="preview-box" style={{ marginTop: 24 }}>
        <div className="preview-section">
          <div className="preview-section-title">Sizes</div>
          <div style={{ display: "flex", gap: 48 }}>
            <StatItem size="lg" label="총 작업량" value="128" unit="건" description="이번 기간 완료 유닛 수" />
            <StatItem size="md" label="총 작업량" value="128" unit="건" description="이번 기간 완료 유닛 수" />
            <StatItem size="sm" label="총 작업량" value="128" unit="건" description="이번 기간 완료 유닛 수" />
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">With Badge</div>
          <div style={{ display: "flex", gap: 48 }}>
            <StatItem size="lg" label="재제작율" value="0.0" unit="%" badge={<Badge variant="weak" color="neutral" size="small">안정</Badge>} description="0건" />
            <StatItem size="lg" label="불량률" value="3.2" unit="%" badge={<Badge variant="weak" color="error" size="small">주의</Badge>} description="12건" />
            <StatItem size="lg" label="완료율" value="98.5" unit="%" badge={<Badge variant="weak" color="success" size="small">양호</Badge>} description="394건" />
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Badge Position: end</div>
          <div style={{ maxWidth: 320 }}>
            <StatItem size="lg" label="완료율" value="98.5" unit="%" badgePosition="end" badge={<Badge variant="weak" color="success" size="small">양호</Badge>} description="394건" />
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-section-title">Card + StatItem Group (실제 사용 패턴)</div>
          <Card variant="outlined" size="large" noPadding>
            <div style={{ display: "flex", alignItems: "stretch" }}>
              <div style={{ flex: 1, padding: "var(--spacing-20)" }}>
                <StatItem size="lg" label="총 작업량" value="0" unit="건" description="이번 기간 완료 유닛 수" />
              </div>
              <div style={{ width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" }} />
              <div style={{ flex: 1, padding: "var(--spacing-20)" }}>
                <StatItem size="lg" label="재제작율" value="0.0" unit="%" badge={<Badge variant="weak" color="neutral" size="small">안정</Badge>} description="0건" />
              </div>
              <div style={{ width: 1, background: "var(--color-line-normal)", alignSelf: "stretch" }} />
              <div style={{ flex: 1, padding: "var(--spacing-20)" }}>
                <StatItem size="lg" label="수정율" value="0.0" unit="%" badge={<Badge variant="weak" color="neutral" size="small">안정</Badge>} description="0건" />
              </div>
            </div>
          </Card>
        </div>
      </div>
      </>
    );
  }

  if (id === "segmented-control") {
    return <SegmentedControlPreview />;
  }

  return null;
}

function CheckboxPreview() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <div className="preview-box">
      <div className="preview-section">
        <div className="preview-section-title">Checkbox.Square (Default)</div>
        <div className="preview-row" style={{ gap: 24 }}>
          <Checkbox.Square label="Unchecked" checked={checked1} onChange={setChecked1} />
          <Checkbox.Square label="Checked" checked={checked2} onChange={setChecked2} />
          <Checkbox.Square label="Disabled" disabled />
          <Checkbox.Square label="Checked Disabled" checked disabled />
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Checkbox.Line</div>
        <div className="preview-row" style={{ gap: 24 }}>
          <Checkbox.Line label="Unchecked" />
          <Checkbox.Line label="Checked" defaultChecked />
          <Checkbox.Line label="Disabled" disabled />
          <Checkbox.Line label="Checked Disabled" defaultChecked disabled />
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Indeterminate (전체 선택)</div>
        <Checkbox.Group gap="compact">
          <Checkbox.Square
            label="전체 선택"
            checked={allChecked}
            indeterminate={someChecked}
            onChange={(next) => setItems(items.map(() => next))}
          />
          <Checkbox.Group gap="compact" style={{ paddingLeft: 24 }}>
            {items.map((v, i) => (
              <Checkbox.Square
                key={i}
                label={`항목 ${i + 1}`}
                checked={v}
                onChange={(next) => {
                  const copy = [...items];
                  copy[i] = next;
                  setItems(copy);
                }}
              />
            ))}
          </Checkbox.Group>
        </Checkbox.Group>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Custom Size (number)</div>
        <div className="preview-row" style={{ alignItems: "center", gap: 24 }}>
          <Checkbox.Square size={32} label="32px" defaultChecked />
          <Checkbox.Square size={24} label="24px (default)" defaultChecked />
          <Checkbox.Square size={20} label="20px" defaultChecked />
          <Checkbox.Square size={16} label="16px" defaultChecked />
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Square vs Line (같은 size)</div>
        <div className="preview-row" style={{ alignItems: "center", gap: 24 }}>
          <Checkbox.Square size={24} label="Square 24" defaultChecked />
          <Checkbox.Line size={24} label="Line 24" defaultChecked />
        </div>
        <div className="preview-row" style={{ alignItems: "center", gap: 24, marginTop: 8 }}>
          <Checkbox.Square size={20} label="Square 20" defaultChecked />
          <Checkbox.Line size={20} label="Line 20" defaultChecked />
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Without Label</div>
        <div className="preview-row" style={{ gap: 16 }}>
          <Checkbox.Square aria-label="선택 1" />
          <Checkbox.Square aria-label="선택 2" defaultChecked />
          <Checkbox.Square aria-label="부분 선택" indeterminate />
        </div>
      </div>
      <div className="preview-section">
        <div className="preview-section-title">Gap (CheckboxGroup)</div>
        <div style={{ display: "flex", gap: 48 }}>
          <div>
            <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>compact (8px)</div>
            <Checkbox.Group gap="compact">
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
            </Checkbox.Group>
          </div>
          <div>
            <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>normal (12px)</div>
            <Checkbox.Group gap="normal">
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
            </Checkbox.Group>
          </div>
          <div>
            <div style={{ color: "var(--color-label-neutral)", fontSize: "var(--font-caption-md-size)", marginBottom: 8 }}>loose (16px)</div>
            <Checkbox.Group gap="loose">
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
              <Checkbox.Square label="Confirm information" defaultChecked />
            </Checkbox.Group>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuPreview() {
  const [selected1, setSelected1] = useState("all");
  const [selected2, setSelected2] = useState("20");
  const [actionResult, setActionResult] = useState("");

  return (
    <div className="preview-box">
      {/* CheckItem filter */}
      <div className="preview-section">
        <div className="preview-section-title">Filter (CheckItem)</div>
        <div className="preview-row">
          <Menu>
            <Menu.Trigger>
              <Button variant="weak" color="primary" size="medium" icon={<ChevronDown size={16} />} iconPosition="trailing">
                {selected1 === "all" ? "전체 작업자" : selected1}
              </Button>
            </Menu.Trigger>
            <Menu.Content>
              <Menu.Header>작업자 선택</Menu.Header>
              <Menu.CheckItem
                checked={selected1 === "all"}
                onCheckedChange={() => setSelected1("all")}
              >
                전체 작업자
              </Menu.CheckItem>
              <Menu.CheckItem
                checked={selected1 === "최지현"}
                onCheckedChange={() => setSelected1("최지현")}
              >
                최지현
              </Menu.CheckItem>
              <Menu.CheckItem
                checked={selected1 === "송도훈"}
                onCheckedChange={() => setSelected1("송도훈")}
              >
                송도훈
              </Menu.CheckItem>
              <Menu.CheckItem
                checked={selected1 === "김명철"}
                onCheckedChange={() => setSelected1("김명철")}
              >
                김명철
              </Menu.CheckItem>
            </Menu.Content>
          </Menu>

          <Menu>
            <Menu.Trigger>
              <Button variant="weak-neutral" size="small" icon={<ChevronDown size={16} />} iconPosition="trailing">
                {selected2}개씩 보기
              </Button>
            </Menu.Trigger>
            <Menu.Content>
              <Menu.CheckItem checked={selected2 === "20"} onCheckedChange={() => setSelected2("20")}>20개씩 보기</Menu.CheckItem>
              <Menu.CheckItem checked={selected2 === "50"} onCheckedChange={() => setSelected2("50")}>50개씩 보기</Menu.CheckItem>
              <Menu.CheckItem checked={selected2 === "100"} onCheckedChange={() => setSelected2("100")}>100개씩 보기</Menu.CheckItem>
            </Menu.Content>
          </Menu>
        </div>
      </div>

      {/* Action Items with icons + danger */}
      <div className="preview-section">
        <div className="preview-section-title">Action Items (icon + danger)</div>
        <div className="preview-row">
          <Menu>
            <Menu.Trigger>
              <Button variant="fill" color="primary" size="medium">
                클릭해보세요
              </Button>
            </Menu.Trigger>
            <Menu.Content>
              <Menu.Header>항목을 선택하세요</Menu.Header>
              <Menu.Item icon={<Pencil />} onSelect={() => setActionResult("수정 클릭됨")}>수정</Menu.Item>
              <Menu.Item icon={<Copy />} onSelect={() => setActionResult("복제 클릭됨")}>복제</Menu.Item>
              <Menu.Item icon={<Settings />} right={<ExternalLink size={16} />} onSelect={() => setActionResult("설정 클릭됨")}>설정</Menu.Item>
              <Menu.Separator />
              <Menu.Item icon={<Trash2 />} color="danger" onSelect={() => setActionResult("삭제 클릭됨")}>삭제</Menu.Item>
              <Menu.Item icon={<Ban />} disabled>비활성 항목</Menu.Item>
            </Menu.Content>
          </Menu>
          {actionResult && (
            <span style={{ fontSize: 13, color: "var(--color-label-neutral)" }}>
              → {actionResult}
            </span>
          )}
        </div>
      </div>

      {/* Blur effect demo on gradient background */}
      <div className="preview-section">
        <div className="preview-section-title">Blur Effect</div>
        <div
          className="preview-row"
          style={{
            background: "linear-gradient(135deg, #e0f0ff 0%, #f0e6ff 50%, #ffe0f0 100%)",
            padding: 24,
            borderRadius: 16,
          }}
        >
          <Menu>
            <Menu.Trigger>
              <Button variant="weak-neutral" size="medium" icon={<ChevronDown size={16} />} iconPosition="trailing">
                블러 확인
              </Button>
            </Menu.Trigger>
            <Menu.Content>
              <Menu.Header>편집</Menu.Header>
              <Menu.Item>첫 번째 메뉴</Menu.Item>
              <Menu.Item>두 번째 메뉴</Menu.Item>
              <Menu.Item>세 번째 메뉴</Menu.Item>
            </Menu.Content>
          </Menu>
        </div>
      </div>
    </div>
  );
}

// --- On this page TOC ---
function useTocTracker(sectionIds: string[]) {
  const [activeId, setActiveId] = useState("");
  useEffect(() => {
    if (sectionIds.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds.join(",")]);
  return activeId;
}

function OnThisPage({ sections }: { sections: { id: string; label: string; indent?: boolean }[] }) {
  const activeId = useTocTracker(sections.map(s => s.id));
  return (
    <aside className="toc">
      <div className="toc-title">On this page</div>
      <nav className="toc-nav">
        {sections.map(s => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`toc-link${activeId === s.id ? " toc-link--active" : ""}${s.indent ? " toc-link--indent" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

// --- Anatomy Diagram (numbered parts) ---
function AnatomyDiagram({ anatomy }: { anatomy: Record<string, any> }) {
  const parts = Object.entries(anatomy);
  return (
    <div className="anatomy-diagram">
      <div className="anatomy-parts">
        {parts.map(([name, props], i) => (
          <div className="anatomy-part" key={name}>
            <span className="anatomy-number">{i + 1}</span>
            <div className="anatomy-part-info">
              <span className="anatomy-part-name">{name}</span>
              {typeof props === "object" && props !== null && (
                <span className="anatomy-part-detail">
                  {Object.entries(props)
                    .filter(([k]) => k !== "rationale")
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(" · ")}
                </span>
              )}
              {typeof props === "object" && props?.rationale && (
                <span className="anatomy-part-rationale">{props.rationale}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Sizes structured table ---
function SizesTable({ sizes }: { sizes: Record<string, any> }) {
  const sizeEntries = Object.entries(sizes);
  // Collect all property keys across sizes
  const allKeys = new Set<string>();
  sizeEntries.forEach(([, vals]) => {
    if (typeof vals === "object" && vals !== null) {
      Object.keys(vals).forEach(k => { if (k !== "rationale") allKeys.add(k); });
    }
  });
  const keys = Array.from(allKeys);

  function formatValue(v: any): string {
    if (v === undefined || v === null) return "—";
    if (typeof v === "object") {
      return Object.entries(v).map(([k2, v2]) => `${k2}: ${v2}`).join(", ");
    }
    return String(v);
  }

  return (
    <table className="token-table sizes-table">
      <thead>
        <tr>
          <th>Size</th>
          {keys.map(k => <th key={k}>{k}</th>)}
        </tr>
      </thead>
      <tbody>
        {sizeEntries.map(([size, vals]) => (
          <tr key={size}>
            <td><strong>{size}</strong></td>
            {keys.map(k => (
              <td key={k}>
                <span className="token-name">{formatValue(vals?.[k])}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// --- Do / Don't cards ---
function DosDontsSection({ items }: { items: Array<{ type: "do" | "dont"; description: string }> }) {
  const dos = items.filter(i => i.type === "do");
  const donts = items.filter(i => i.type === "dont");
  return (
    <div className="dos-donts">
      {dos.length > 0 && (
        <div className="dos-donts-col">
          <div className="dos-donts-header dos-donts-header--do">Do</div>
          {dos.map((d, i) => (
            <div className="dos-donts-card dos-donts-card--do" key={i}>
              <span className="dos-donts-icon">&#10003;</span>
              <span>{d.description}</span>
            </div>
          ))}
        </div>
      )}
      {donts.length > 0 && (
        <div className="dos-donts-col">
          <div className="dos-donts-header dos-donts-header--dont">Don't</div>
          {donts.map((d, i) => (
            <div className="dos-donts-card dos-donts-card--dont" key={i}>
              <span className="dos-donts-icon">&#10007;</span>
              <span>{d.description}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- Motion section ---
function MotionSection({ motion }: { motion: Record<string, any> }) {
  return (
    <div className="motion-grid">
      {Object.entries(motion).map(([name, m]) => (
        <div className="motion-card" key={name}>
          <div className="motion-card-header">{name}</div>
          <div className="motion-card-props">
            {m.scale && <div><span className="motion-prop-label">scale:</span> <span className="token-name">{m.scale}</span></div>}
            {m.duration && <div><span className="motion-prop-label">duration:</span> <span className="token-name">{m.duration}</span></div>}
            {m.easing && <div><span className="motion-prop-label">easing:</span> <span className="token-name">{m.easing}</span></div>}
            {m.type && <div><span className="motion-prop-label">type:</span> <span className="token-name">{m.type}</span></div>}
          </div>
          <div className="motion-card-rationale">{m.rationale}</div>
        </div>
      ))}
    </div>
  );
}

// --- Accessibility section ---
function AccessibilitySection({ acc }: { acc: Record<string, any> }) {
  return (
    <div className="acc-grid">
      {Object.entries(acc).map(([key, val]) => {
        if (typeof val === "string") {
          return (
            <div className="acc-item" key={key}>
              <span className="acc-label">{key}</span>
              <span className="acc-value">{val}</span>
            </div>
          );
        }
        if (typeof val === "object" && val !== null) {
          return (
            <div className="acc-item acc-item--nested" key={key}>
              <span className="acc-label">{key}</span>
              <div className="acc-nested">
                {Object.entries(val).map(([k2, v2]) => (
                  <div key={k2} className="acc-nested-row">
                    <span className="token-name">{k2}</span>
                    <span className="acc-value">{String(v2)}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

// --- Build TOC sections from comp meta ---
function buildTocSections(comp: any) {
  const sections: { id: string; label: string; indent?: boolean }[] = [];
  if (comp.anatomy) sections.push({ id: "sec-anatomy", label: "Anatomy" });
  sections.push({ id: "sec-preview", label: "Preview" });
  if (comp.variants) sections.push({ id: "sec-variants", label: "Variants" });
  if (comp.tokens) sections.push({ id: "sec-tokens", label: "Tokens" });
  if (comp.states) sections.push({ id: "sec-states", label: "States" });
  if (comp.sizes) sections.push({ id: "sec-sizes", label: "Sizes" });
  if (comp.motion) sections.push({ id: "sec-motion", label: "Motion" });
  if (comp.usage) sections.push({ id: "sec-usage", label: "Usage" });
  if (comp.hierarchy) sections.push({ id: "sec-hierarchy", label: "Hierarchy" });
  if (comp.dosDonts) sections.push({ id: "sec-dosdont", label: "How to use" });
  if (comp.accessibility) sections.push({ id: "sec-accessibility", label: "Accessibility" });
  if (comp.constraints) sections.push({ id: "sec-constraints", label: "Constraints" });
  if (comp["sub-components"] || comp.subComponents) sections.push({ id: "sec-subcomponents", label: "Sub-components" });
  return sections;
}

function ComponentPage({ comp }: { comp: any }) {
  const tocSections = buildTocSections(comp);
  const subs = comp["sub-components"] || comp.subComponents;

  return (
    <div className="component-page-layout">
      <div className="component-page-main">
        {/* Header */}
        <div className="page-header">
          <h2 className="page-title">{comp.name}</h2>
          <p className="page-desc">{comp.description}</p>
          {comp.intent && (
            <div className="page-intent">
              <strong>Intent:</strong> {comp.intent}
            </div>
          )}
        </div>

        {/* 1. Anatomy — structure first */}
        {comp.anatomy && (
          <div className="section" id="sec-anatomy">
            <h3 className="section-title">Anatomy</h3>
            <AnatomyDiagram anatomy={comp.anatomy} />
          </div>
        )}

        {/* 2. Preview — interactive */}
        <div className="section" id="sec-preview">
          <h3 className="section-title">Preview</h3>
          <ComponentPreview compName={comp.name} />
        </div>

        {/* 3. Variants */}
        {comp.variants && (
          <div className="section" id="sec-variants">
            <h3 className="section-title">Variants</h3>
            {Object.entries(comp.variants).map(([key, variant]: [string, any]) => (
              <div className="subsection" key={key}>
                <h4 className="subsection-title">{key}</h4>
                {variant.description && <p className="subsection-desc">{variant.description}</p>}
                <TokenTable obj={variant.tokens || variant} />
              </div>
            ))}
          </div>
        )}

        {/* 4. Tokens */}
        {comp.tokens && (
          <div className="section" id="sec-tokens">
            <h3 className="section-title">Tokens</h3>
            {Object.entries(comp.tokens).map(([key, tokenGroup]: [string, any]) => (
              <div className="subsection" key={key}>
                <h4 className="subsection-title">{key}</h4>
                {typeof tokenGroup === "object" && tokenGroup !== null && tokenGroup.rationale && (
                  <p className="subsection-desc">{tokenGroup.rationale}</p>
                )}
                <TokenTable obj={typeof tokenGroup === "string" ? { value: tokenGroup } : tokenGroup} />
              </div>
            ))}
          </div>
        )}

        {/* 5. States */}
        {comp.states && (
          <div className="section" id="sec-states">
            <h3 className="section-title">States</h3>
            {Object.entries(comp.states).map(([key, state]) => (
              <div className="subsection" key={key}>
                <h4 className="subsection-title">{key}</h4>
                <TokenTable obj={state} />
              </div>
            ))}
          </div>
        )}

        {/* 6. Sizes — structured table */}
        {comp.sizes && (
          <div className="section" id="sec-sizes">
            <h3 className="section-title">Sizes</h3>
            <SizesTable sizes={comp.sizes} />
            {/* Rationale per size */}
            <div className="sizes-rationale-list">
              {Object.entries(comp.sizes).map(([size, vals]: [string, any]) => (
                vals?.rationale && (
                  <div className="sizes-rationale" key={size}>
                    <strong>{size}</strong> — {vals.rationale}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* 7. Motion */}
        {comp.motion && (
          <div className="section" id="sec-motion">
            <h3 className="section-title">Motion</h3>
            <MotionSection motion={comp.motion} />
          </div>
        )}

        {/* 8. Usage */}
        {comp.usage && (
          <div className="section" id="sec-usage">
            <h3 className="section-title">Usage</h3>
            <div className="usage-list">
              {comp.usage.map((u: any, i: number) => (
                <div className="usage-item" key={i}>
                  <h4 className="usage-item-title">{u.title}</h4>
                  <p className="usage-item-desc">{u.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. Hierarchy */}
        {comp.hierarchy && (
          <div className="section" id="sec-hierarchy">
            <h3 className="section-title">Hierarchy</h3>
            <div className="hierarchy-list">
              {comp.hierarchy.map((h: any, i: number) => (
                <div className="hierarchy-item" key={i}>
                  <span className="hierarchy-level">{h.level}</span>
                  <span className="hierarchy-desc">{h.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. How to use (Do / Don't) */}
        {comp.dosDonts && (
          <div className="section" id="sec-dosdont">
            <h3 className="section-title">How to use</h3>
            <DosDontsSection items={comp.dosDonts} />
          </div>
        )}

        {/* 11. Accessibility */}
        {comp.accessibility && (
          <div className="section" id="sec-accessibility">
            <h3 className="section-title">Accessibility</h3>
            <AccessibilitySection acc={comp.accessibility} />
          </div>
        )}

        {/* 12. Constraints */}
        {comp.constraints && (
          <div className="section" id="sec-constraints">
            <h3 className="section-title">Constraints</h3>
            {comp.constraints.map((c: any, i: number) => (
              <div className="constraint-card" key={i}>
                <div className="constraint-icon rule">!</div>
                <div>
                  <div className="constraint-rule">{c.rule}</div>
                  {c.rationale && <div className="constraint-rationale">{c.rationale}</div>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 13. Sub-components */}
        {subs && (
          <div className="section" id="sec-subcomponents">
            <h3 className="section-title">Sub-components</h3>
            {Object.entries(subs).map(([key, sub]: [string, any]) => (
              <div className="subsection" key={key}>
                <h4 className="subsection-title">{key}</h4>
                {sub.description && <p className="subsection-desc">{sub.description}</p>}
                <TokenTable obj={sub.tokens || sub} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right TOC */}
      <OnThisPage sections={tocSections} />
    </div>
  );
}

// --- App ---

export function App() {
  const [page, setPage] = useState("overview");

  function navigateTo(id: string) {
    setPage(id);
    window.scrollTo(0, 0);
  }

  function renderContent() {
    switch (page) {
      case "overview": return <OverviewPage />;
      case "colors": return <ColorsPage />;
      case "typography": return <TypographyPage />;
      case "spacing": return <SpacingPage />;
      case "radius": return <RadiusPage />;
      case "elevation": return <ElevationPage />;
      case "border": return <BorderPage />;
      case "constraints": return <ConstraintsPage />;
      default: {
        const comp = COMPONENTS.find((c) => slug(c.name) === page);
        if (comp) return <ComponentPage comp={comp} />;
        return <div>Page not found</div>;
      }
    }
  }

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="logo">
            diit<span className="logo-sub">design system</span>
          </span>
        </div>
        <nav className="sidebar-nav">
          {NAV.map((group) => (
            <div key={group.section}>
              <div className="nav-section">{group.section}</div>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  className={`nav-item ${page === item.id ? "active" : ""}`}
                  onClick={() => navigateTo(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <main className="main">
        <div className="main-content">{renderContent()}</div>
      </main>
    </>
  );
}
