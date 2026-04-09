import type { ReactNode, HTMLAttributes } from "react";
import type { ComponentMeta } from "../meta.js";
import "./Badge.css";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Badge",
  description: "상태, 카테고리, 수량 등을 시각적으로 전달하는 정적 레이블 컴포넌트. variant(시각적 표현) × color(의미) 두 축으로 조합한다",
  intent: "정보의 상태나 분류를 한눈에 파악할 수 있게 한다",
  axes: {
    variant: {
      description: "시각적 표현 방식. 정보의 시각적 무게를 결정한다",
      options: {
        solid: "진한 배경 + 흰 텍스트. 가장 강한 강조. 알림 카운트, 긴급 상태 등에 사용",
        weak: "연한 배경 + 컬러 텍스트. 기본 상태 표시. 가장 자주 사용",
        outlined: "투명 배경 + 보더 + 컬러 텍스트. 가벼운 분류/태그",
      },
    },
    color: {
      description: "정보의 의미. 어떤 종류의 상태인지 전달한다",
      options: {
        neutral: "범용. 색상 의미 없는 일반 라벨",
        primary: "정보/브랜드. blue 계열",
        error: "긴급/에러. red 계열",
        success: "완료/성공. green 계열",
        warning: "주의/경고. amber 계열",
      },
    },
  },
  tokens: {
    "solid.neutral": {
      background: "fill.strong",
      text: "label.normal",
      rationale: "중립 solid. 10% grey 배경에 기본 텍스트. 의미 없는 강조",
    },
    "solid.primary": {
      background: "primary.normal",
      text: "static.white",
      rationale: "브랜드 blue solid. 알림 카운트 등 시선 집중",
    },
    "solid.error": {
      background: "error.normal",
      text: "static.white",
      rationale: "긴급 상태. 빨간 배경으로 즉시 인지",
    },
    "solid.success": {
      background: "success.normal",
      text: "static.white",
      rationale: "완료/활성 상태",
    },
    "solid.warning": {
      background: "warning.normal",
      text: "static.white",
      rationale: "주의 상태",
    },
    "weak.neutral": {
      background: "fill.normal",
      text: "label.neutral",
      rationale: "비-palette 중립. 6% grey 배경 + neutral 텍스트. 가장 가벼운 보조 정보",
    },
    "weak.primary": {
      background: "primary.weak-bg",
      text: "primary.weak-text",
      rationale: "연한 blue 배경 + AA 보장 텍스트. 상태 표시의 기본",
    },
    "weak.error": {
      background: "error.weak-bg",
      text: "error.weak-text",
      rationale: "연한 red 배경. solid.error보다 약한 경고",
    },
    "weak.success": {
      background: "success.weak-bg",
      text: "success.weak-text",
      rationale: "연한 green 배경. 진행중, 활성 등",
    },
    "weak.warning": {
      background: "warning.weak-bg",
      text: "warning.weak-text",
      rationale: "연한 amber 배경. 주의 필요",
    },
    "outlined.neutral": {
      background: "transparent",
      text: "label.neutral",
      border: "line.normal",
      rationale: "가장 가벼운 분류 태그. 배경 없이 보더만으로 영역감",
    },
    "outlined.primary": {
      background: "transparent",
      text: "primary.weak-text",
      border: "currentColor 20% alpha",
      rationale: "primary 색상의 가벼운 분류",
    },
    "outlined.error": {
      background: "transparent",
      text: "error.weak-text",
      border: "currentColor 20% alpha",
      rationale: "에러 색상의 가벼운 분류",
    },
    "outlined.success": {
      background: "transparent",
      text: "success.weak-text",
      border: "currentColor 20% alpha",
      rationale: "성공 색상의 가벼운 분류",
    },
    "outlined.warning": {
      background: "transparent",
      text: "warning.weak-text",
      border: "currentColor 20% alpha",
      rationale: "경고 색상의 가벼운 분류",
    },
  },
  sizes: {
    medium: {
      typography: "caption.md.medium",
      height: 28,
      padding: { vertical: "spacing.4", horizontal: "spacing.8" },
      radius: "radius.8",
      iconSize: 14,
      rationale: "기본 사이즈. 카드, 리스트 아이템 등 일반 컨텍스트",
    },
    small: {
      typography: "caption.sm.medium",
      height: 24,
      padding: { vertical: "spacing.2", horizontal: "spacing.6" },
      radius: "radius.6",
      iconSize: 12,
      rationale: "밀집된 UI. 테이블 행 내부 등",
    },
    xsmall: {
      typography: "caption.sm.medium",
      height: 20,
      padding: { vertical: "spacing.2", horizontal: "spacing.4" },
      radius: "radius.4",
      iconSize: 10,
      rationale: "최소 사이즈. 인라인 상태 표시",
    },
  },
  anatomy: {
    container: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "spacing.4" },
    label: { element: "span", whiteSpace: "nowrap" },
    icon: { position: "leading | trailing", flexShrink: 0 },
    group: { display: "inline-flex", flexWrap: "wrap", gap: "medium → spacing.8, small/xsmall → spacing.6" },
  },
  accessibility: {
    role: "정적 텍스트 — 추가 role 불필요 (span 사용)",
    aria: {
      label: "시각적 색상만으로 상태를 전달하는 경우 aria-label로 의미 보충",
    },
  },
  constraints: [
    { rule: "클릭 등 액션을 제공하지 않는다", rationale: "Button, Chip과 구분. 액션으로 오해하지 않도록 한다" },
    { rule: "짧고 명확한 단어를 사용한다", rationale: "작은 공간에 압축적으로 정보를 전달해야 한다" },
    { rule: "Border의 색상이나 둥글기를 임의로 변경하지 않는다", rationale: "일관된 시각 언어를 유지한다" },
    { rule: "한 컨텍스트에서 과도하게 많은 색상을 혼용하지 않는다", rationale: "색상 의미가 흐려진다" },
  ],
  usage: [
    { title: "상태 표시", description: "진행중, 완료, 실패 등 워크플로우 상태를 표시할 때 사용한다" },
    { title: "카테고리 분류", description: "콘텐츠의 종류나 태그를 시각적으로 구분할 때 사용한다" },
    { title: "카운트/알림", description: "solid variant로 읽지 않은 메시지 수 등을 강조할 때 사용한다" },
    { title: "Color Customize", description: "CSS 변수 --dds-badge-bg, --dds-badge-color, --dds-badge-border를 style prop으로 전달하여 커스텀 색상을 적용할 수 있다. Accent/Status 등 시스템 컬러 외의 색상이 필요할 때 사용한다" },
  ],
  dosDonts: [
    { type: "do", description: "Badge로 콘텐츠의 부가 정보를 표시할 수 있다" },
    { type: "do", description: "작은 공간에 압축적으로 정보를 전달하기 위해 짧고 명확한 단어를 사용한다" },
    { type: "do", description: "solid + weak 조합으로 정보의 위계를 표현한다" },
    { type: "dont", description: "클릭 등 액션을 제공하지 않는다. Button, Chip과 구분하여 사용한다" },
    { type: "dont", description: "Border의 색상이나 둥글기를 임의로 변경하여 사용하지 않는다" },
  ],
  hierarchy: [
    { level: "Level 4 — Solid accent", description: "화면 내에서 가장 중요하고 주목도 높은 정보를 강조하여 전달한다" },
    { level: "Level 3 — Weak accent", description: "주요 정보 다음으로 주목이 필요한 상태를 나타낸다" },
    { level: "Level 2 — Outlined / Weak neutral", description: "콘텐츠의 일반적인 상태나 분류 정보를 중립적으로 표시한다" },
    { level: "Level 1 — Outlined neutral", description: "가장 낮은 우선순위의 부가 정보를 표시한다" },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type BadgeVariant = "solid" | "weak" | "outlined";
export type BadgeColor = "neutral" | "primary" | "error" | "success" | "warning";
export type BadgeSize = "xsmall" | "small" | "medium";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: BadgeSize;
  /** ReactNode 아이콘 (SVG 컴포넌트, 라이브러리 아이콘 등) */
  icon?: ReactNode;
  /** 이미지 URL (SVG, PNG 등). icon과 src 중 하나만 사용 */
  src?: string;
  iconPosition?: "leading" | "trailing";
  children?: ReactNode;
}

export function Badge({
  variant = "weak",
  color = "neutral",
  size = "medium",
  icon,
  src,
  iconPosition = "leading",
  children,
  className = "",
  ...rest
}: BadgeProps) {
  const cls = [
    "dds-badge",
    `dds-badge--${variant}-${color}`,
    `dds-badge--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconNode = src
    ? <span className="dds-badge__icon"><img src={src} alt="" aria-hidden="true" /></span>
    : icon ? <span className="dds-badge__icon">{icon}</span> : null;

  return (
    <span className={cls} {...rest}>
      {iconNode && iconPosition === "leading" && iconNode}
      {children && <span className="dds-badge__label">{children}</span>}
      {iconNode && iconPosition === "trailing" && iconNode}
    </span>
  );
}

// ── BadgeGroup ──────────────────────────────────────────────

export interface BadgeGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** gap 크기를 결정하는 사이즈. xsmall/small → 6px, medium → 8px */
  size?: BadgeSize;
  children?: ReactNode;
}

export function BadgeGroup({
  size = "medium",
  children,
  className = "",
  ...rest
}: BadgeGroupProps) {
  const cls = [
    "dds-badge-group",
    `dds-badge-group--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} role="group" {...rest}>
      {children}
    </div>
  );
}
