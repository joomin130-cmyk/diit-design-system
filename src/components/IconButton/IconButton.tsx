import type { ReactNode, ButtonHTMLAttributes } from "react";
import type { ComponentMeta } from "../meta.js";
import "./IconButton.css";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "IconButton",
  description: "아이콘만으로 구성된 정사각 인터랙티브 컴포넌트. 보조 액션, 툴바, 카드 헤더 등에서 사용한다",
  intent: "텍스트 없이 아이콘만으로 명확한 행동을 제공한다. aria-label이 필수이며, 시각적 무게를 variant로 조절한다",
  axes: {
    variant: {
      description: "시각적 표현 방식. 행동의 시각적 무게를 결정한다",
      options: {
        solid: "채워진 배경. 강한 존재감. 강조된 단독 액션에 사용",
        weak: "반투명 배경. 보조 역할. solid보다 가벼운 시각적 위계",
        "weak-neutral": "중립 반투명 배경. 색상 의미 없이 영역감만 제공. 툴바, 카드 헤더 등 범용",
        outline: "테두리만. 배경 없음. 명시적 영역 표현이 필요할 때",
        ghost: "배경·테두리 없음. 가장 가벼운 무게. 밀집된 UI에서 사용",
      },
    },
  },
  tokens: {
    solid: {
      background: "primary.normal",
      icon: "static.white",
      hover: "primary.hover",
      pressed: "primary.pressed",
      disabled: "interaction.disabled",
      rationale: "palette 컴포넌트. hover/pressed는 직접 background 변경",
    },
    weak: {
      background: "primary.weak-bg",
      icon: "primary.weak-text",
      hover: "primary.weak-bg-hover",
      pressed: "primary.weak-bg-pressed",
      disabled: "interaction.disabled",
      rationale: "palette 컴포넌트. 8%→12%→16% 배경 농도 변화",
    },
    "weak-neutral": {
      background: "fill.normal",
      icon: "label.neutral",
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled",
      rationale: "비-palette 컴포넌트. fill.normal(6% grey) 배경 + label.neutral 아이콘. 색상 의미 없이 영역감만 제공",
    },
    outline: {
      background: "transparent",
      border: "line.solid",
      icon: "label.normal",
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled",
      rationale: "비-palette 컴포넌트. hover/pressed는 ::after 오버레이",
    },
    ghost: {
      background: "transparent",
      icon: "label.normal",
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled",
      rationale: "비-palette 컴포넌트. hover/pressed는 ::after 오버레이",
    },
  },
  sizes: {
    large: {
      size: 48,
      iconSize: 24,
      radius: "radius.12",
      rationale: "기본 사이즈. 모바일 터치 타깃(44px) 충족",
    },
    medium: {
      size: 40,
      iconSize: 20,
      radius: "radius.10",
      rationale: "데스크톱 UI, 카드 헤더 등 보편적 사용",
    },
    small: {
      size: 32,
      iconSize: 16,
      radius: "radius.8",
      rationale: "밀집된 UI. 테이블 행 내부, 툴바 등",
    },
  },
  states: {
    default: { description: "기본 상태", cursor: "pointer" },
    hover: { description: "마우스 오버. solid/weak는 직접 background 변경, weak-neutral/outline/ghost는 ::after 오버레이" },
    focus: { description: "키보드 포커스. focus-visible에서만 표시", ring: { color: "primary.normal", width: "border.medium", offset: "spacing.2" } },
  },
  motion: {
    press: {
      scale: "scale.press-sm",
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "press-down은 빠르고 직선적 (80ms). 작은 버튼이므로 press-sm 스케일 사용",
    },
    release: {
      duration: "duration.expressive",
      easing: "easing.spring",
      rationale: "복귀는 느리고 탄성적 (240ms + overshoot). 쫀득한 느낌",
    },
    hover: {
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "배경색/오버레이 변화는 빠르고 자연스럽게",
    },
  },
  anatomy: {
    container: { display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", aspectRatio: "1 / 1" },
    icon: { flexShrink: 0 },
    overlay: { element: "::after", position: "absolute", inset: 0, pointerEvents: "none", rationale: "disabled 오버레이 (공통) + weak-neutral/ghost/outline의 hover/pressed 오버레이" },
  },
  accessibility: {
    role: "button (semantic HTML <button> 사용 시 자동)",
    keyboard: { Enter: "클릭 실행", Space: "클릭 실행" },
    aria: {
      label: "aria-label 필수. 아이콘만으로는 기능을 전달할 수 없다",
      disabled: "aria-disabled — disabled prop 시 적용",
    },
    focusVisible: "키보드 탐색 시에만 focus ring 표시",
  },
  constraints: [
    { rule: "aria-label 없이 사용 금지", rationale: "아이콘만으로는 스크린 리더가 기능을 전달할 수 없다" },
    { rule: "small 사이즈는 모바일 단독 터치 타깃으로 사용 금지", rationale: "32px는 WCAG 최소 터치 타깃(44px)에 미달한다" },
    { rule: "ghost variant를 단독 CTA로 사용 금지", rationale: "시각적 무게가 없어 행동 유도가 불가능하다" },
    { rule: "solid variant는 한 영역에 1개 이하 권장", rationale: "여러 강한 아이콘 버튼은 시각적 혼란을 유발한다" },
  ],
  usage: [
    { title: "닫기 / 더보기", description: "ghost variant로 카드·모달 헤더에 닫기(X)·더보기(...) 버튼을 배치한다" },
    { title: "툴바 액션", description: "outline 또는 weak-neutral variant를 사용하여 수평 툴바 내 아이콘 액션을 제공한다" },
    { title: "src(URL) 입력", description: "icon prop 대신 src에 URL을 넘기면 <img>로 렌더링된다. SVG, PNG 등 지원" },
  ],
  dosDonts: [
    { type: "do", description: "ghost variant로 밀집된 UI에서 시각적 노이즈를 최소화한다" },
    { type: "do", description: "반드시 aria-label을 제공하여 스크린 리더 접근성을 보장한다" },
    { type: "dont", description: "solid variant를 한 영역에 여러 개 배치하지 않는다" },
    { type: "dont", description: "아이콘 없이 빈 IconButton을 사용하지 않는다" },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type IconButtonVariant = "solid" | "weak" | "weak-neutral" | "outline" | "ghost";
export type IconButtonSize = "small" | "medium" | "large";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  /** ReactNode 아이콘 (SVG 컴포넌트, 라이브러리 아이콘 등) */
  icon?: ReactNode;
  /** 이미지 URL (SVG, PNG 등). icon과 src 중 하나는 필수 */
  src?: string;
  "aria-label": string;
}

export function IconButton({
  variant = "ghost",
  size = "medium",
  icon,
  src,
  className = "",
  disabled,
  ...rest
}: IconButtonProps) {
  const cls = [
    "dds-icon-btn",
    `dds-icon-btn--${variant}`,
    `dds-icon-btn--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={cls}
      disabled={disabled}
      {...rest}
    >
      <span className="dds-icon-btn__icon">
        {src ? <img src={src} alt="" aria-hidden="true" /> : icon}
      </span>
    </button>
  );
}
