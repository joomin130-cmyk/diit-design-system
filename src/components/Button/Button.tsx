import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import type { ComponentMeta } from "../meta.js";
import "./Button.css";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Button",
  description: "사용자 행동을 유도하는 인터랙티브 컴포넌트. variant(시각적 표현) × color(의미) 두 축으로 조합한다",
  intent: "사용자가 다음 행동을 명확히 인지하고 실행할 수 있게 한다",
  axes: {
    variant: {
      description: "시각적 표현 방식. 행동의 시각적 무게를 결정한다",
      options: {
        fill: "채워진 배경. 강한 존재감. 주요 행동에 사용",
        weak: "반투명 배경. 보조 역할. fill과 함께 사용 시 시각적 위계를 만든다",
        "weak-neutral": "중립 반투명 배경. 색상 의미 없이 범용 보조 행동에 사용. 라벨은 neutral 톤",
      },
    },
    color: {
      description: "행동의 의미. 어떤 종류의 행동인지 전달한다",
      options: {
        primary: "일반적인 행동. 브랜드 blue 계열",
        danger: "삭제·초기화 등 위험한 행동. red 계열",
      },
    },
  },
  tokens: {
    "fill.primary": {
      background: "primary.normal",
      text: "static.white",
      hover: "primary.hover",
      pressed: "primary.pressed",
      disabled: "interaction.disabled",
      rationale: "가장 강한 CTA. primary.normal 배경 위 흰 텍스트로 최대 시각적 무게. hover/pressed는 같은 blue 계열로 변화",
    },
    "fill.danger": {
      background: "error.normal",
      text: "static.white",
      hover: "error.hover",
      pressed: "error.pressed",
      disabled: "interaction.disabled",
      rationale: "위험한 행동의 최종 확인. hover/pressed는 같은 red 계열로 변화",
    },
    "weak.primary": {
      background: "primary.weak-bg",
      text: "primary.weak-text",
      hover: "primary.weak-bg-hover",
      pressed: "primary.weak-bg-pressed",
      disabled: "interaction.disabled",
      rationale: "보조 행동. primary 색상의 8% 배경 + AA 보장 텍스트. hover/pressed는 12%→16%로 진해짐",
    },
    "weak.danger": {
      background: "error.weak-bg",
      text: "error.weak-text",
      hover: "error.weak-bg-hover",
      pressed: "error.weak-bg-pressed",
      disabled: "interaction.disabled",
      rationale: "위험 행동의 보조 선택지. fill.danger보다 약한 경고. hover/pressed는 같은 red 계열로 진해짐",
    },
    "weak-neutral": {
      background: "fill.normal",
      text: "label.neutral",
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled",
      rationale: "비-palette 컴포넌트. fill.normal(6% grey) 배경 + label.neutral 텍스트. 색상 의미 없는 범용 보조 행동",
    },
  },
  sizes: {
    xlarge: {
      typography: "body.sm.medium",
      minWidth: 120,
      minHeight: 56,
      padding: { vertical: "spacing.12", horizontal: "spacing.24" },
      radius: "radius.16",
      iconSize: 20,
      rationale: "기본 사이즈. 모바일 터치 타깃(56px) 충족. 가장 자주 사용",
    },
    large: {
      typography: "body.sm.medium",
      minWidth: 100,
      minHeight: 48,
      padding: { vertical: "spacing.8", horizontal: "spacing.16" },
      radius: "radius.12",
      iconSize: 18,
      rationale: "WCAG 최소 터치 타깃(44px) 초과. 여유 있는 보조 버튼",
    },
    medium: {
      typography: "body.sm.medium",
      minWidth: 80,
      minHeight: 38,
      padding: { vertical: "spacing.4", horizontal: "spacing.16" },
      radius: "radius.12",
      iconSize: 16,
      rationale: "밀집된 UI용. 테이블 행 내부, 인라인 액션 등",
    },
    small: {
      typography: "caption.md.medium",
      minWidth: 64,
      minHeight: 32,
      padding: { vertical: "spacing.2", horizontal: "spacing.10" },
      radius: "radius.8",
      iconSize: 14,
      rationale: "최소 사이즈. 칩 내부 액션, 태그 삭제 등 극히 제한된 공간",
    },
  },
  display: {
    inline: "콘텐츠 너비에 맞춤. 기본값",
    block: "부모 너비에 맞춤. max-width 제한 있음",
    full: "부모 너비 100%. 모바일 하단 CTA 등",
  },
  states: {
    default: { description: "기본 상태", cursor: "pointer" },
    hover: { description: "마우스 오버. palette 파생 토큰으로 직접 background 변경", transition: "background-color duration.fast easing.default" },
    focus: { description: "키보드 포커스. focus-visible에서만 표시", ring: { color: "primary.normal", width: "border.medium", offset: "spacing.2" } },
  },
  motion: {
    press: {
      scale: "scale.press",
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "press-down은 빠르고 직선적 (80ms). 즉각 반응감",
    },
    release: {
      duration: "duration.expressive",
      easing: "easing.spring",
      rationale: "복귀는 느리고 탄성적 (240ms + overshoot). 쫀득한 느낌",
    },
    hover: {
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "배경색 변화는 빠르고 자연스럽게",
    },
    loading: {
      type: "sequential-bounce",
      duration: "1.4s",
      rationale: "3개 dot이 순차적으로 bounce. 진행 중임을 암시",
    },
  },
  anatomy: {
    container: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "spacing.4", position: "relative", overflow: "hidden" },
    label: { element: "span", whiteSpace: "nowrap" },
    icon: { position: "leading | trailing", flexShrink: 0 },
    overlay: { element: "::after", position: "absolute", inset: 0, pointerEvents: "none", rationale: "disabled 오버레이 전용. hover/pressed는 palette 파생 토큰으로 직접 background 변경" },
    loadingDots: { count: 3, animation: "sequential bounce, 1.4s infinite" },
  },
  accessibility: {
    role: "button (semantic HTML <button> 사용 시 자동)",
    keyboard: { Enter: "클릭 실행", Space: "클릭 실행" },
    aria: {
      disabled: "aria-disabled — disabled prop 시 적용",
      busy: "aria-busy — loading prop 시 적용",
      label: "아이콘만 있는 버튼은 반드시 aria-label 제공",
    },
    focusVisible: "키보드 탐색 시에만 focus ring 표시",
  },
  constraints: [
    { rule: "화면당 fill.primary는 최대 1개", rationale: "주요 CTA가 여러 개이면 사용자의 행동 우선순위가 흐려진다" },
    { rule: "fill.danger는 confirm dialog 없이 단독 사용 금지", rationale: "되돌릴 수 없는 행동은 반드시 2단계 확인을 거쳐야 한다" },
    { rule: "fill.danger와 fill.primary를 같은 화면에 동급 무게로 배치 금지", rationale: "두 강한 CTA가 경쟁하면 사용자 판단이 느려진다" },
    { rule: "small 사이즈는 모바일 단독 터치 타깃으로 사용 금지", rationale: "28px는 WCAG 최소 터치 타깃(44px)에 미달한다" },
    { rule: "loading 상태에서는 중복 클릭 방지 (pointer-events: none)", rationale: "이중 제출 방지" },
    { rule: "disabled 상태보다 에러 메시지를 우선 사용", rationale: "disabled는 '왜 안 되는지' 전달하지 못한다" },
  ],
  usage: [
    { title: "Icon only", description: "Label button과 함께 가벼운 행동을 제시할 때 아이콘만 사용할 수 있다" },
    { title: "Leading icon", description: "Button label의 추가 설명을 도울 때 사용한다" },
    { title: "Trailing icon", description: "Button의 행동 자체를 강하게 유도할 때 사용한다 (예: 화살표)" },
    { title: "Loading", description: "파일 업로드와 같이 간단한 로딩 상태를 표현할 때 사용한다. 로딩 중 페이지를 이탈할 경우 동작이 중단된다" },
  ],
  dosDonts: [
    { type: "do", description: "커스텀을 통해 Destructive button을 표현할 수 있다" },
    { type: "do", description: "fill + weak 조합으로 행동 위계를 표현한다" },
    { type: "dont", description: "Button의 높이와 둥글기를 임의로 변경하지 않는다" },
    { type: "dont", description: "fill.primary를 한 화면에 2개 이상 사용하지 않는다" },
    { type: "dont", description: "아이콘만 있는 버튼에 aria-label 없이 사용하지 않는다" },
  ],
  hierarchy: [
    { level: "Level 4 — Primary fill", description: "화면 내에서 가장 중요한 메인 행동을 유도 및 제안한다" },
    { level: "Level 3 — Primary weak", description: "미리보기, 임시 저장 등 대체 행동을 제안한다" },
    { level: "Level 2 — Weak-neutral", description: "Toggle Button을 보조한다" },
    { level: "Level 1 — Weak-neutral assistive", description: "닫기, 취소, 돌아가기 등 보조 행동을 제시한다" },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type ButtonVariant = "fill" | "weak" | "weak-neutral";
export type ButtonColor = "primary" | "danger";
export type ButtonSize = "small" | "medium" | "large" | "xlarge";
export type ButtonDisplay = "inline" | "block" | "full";

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  display?: ButtonDisplay;
  loading?: boolean;
  /** ReactNode 아이콘 (SVG 컴포넌트, 라이브러리 아이콘 등) */
  icon?: ReactNode;
  /** 이미지 URL (SVG, PNG 등). icon과 src 중 하나만 사용 */
  src?: string;
  iconPosition?: "leading" | "trailing";
  children?: ReactNode;
}

export type ButtonProps = ButtonBaseProps &
  (
    | ({ as?: "button" } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">)
    | ({ as: "a" } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color">)
  );

function LoadingDots() {
  return (
    <span className="dds-btn__dots" aria-hidden="true">
      <span className="dds-btn__dot" />
      <span className="dds-btn__dot" />
      <span className="dds-btn__dot" />
    </span>
  );
}

export function Button({
  as = "button",
  variant = "fill",
  color = "primary",
  size = "xlarge",
  display = "inline",
  loading = false,
  icon,
  src,
  iconPosition = "leading",
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const variantCls = variant === "weak-neutral"
    ? "dds-btn--weak-neutral"
    : `dds-btn--${variant}-${color}`;

  const cls = [
    "dds-btn",
    variantCls,
    `dds-btn--${size}`,
    `dds-btn--${display}`,
    loading && "dds-btn--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconNode = src
    ? <span className="dds-btn__icon"><img src={src} alt="" aria-hidden="true" /></span>
    : icon ? <span className="dds-btn__icon">{icon}</span> : null;

  const content = (
    <>
      {loading && <LoadingDots />}
      <span className={`dds-btn__content${loading ? " dds-btn__content--hidden" : ""}`}>
        {iconNode && iconPosition === "leading" && iconNode}
        {children && <span className="dds-btn__label">{children}</span>}
        {iconNode && iconPosition === "trailing" && iconNode}
      </span>
    </>
  );

  if (as === "a") {
    return (
      <a
        className={cls}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={cls}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
