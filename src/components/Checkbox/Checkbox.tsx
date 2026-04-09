import { type ReactNode, type InputHTMLAttributes, type HTMLAttributes, useState, useCallback, useRef, useEffect } from "react";
import type { ComponentMeta } from "../meta.js";
import "./Checkbox.css";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Checkbox",
  description: "선택 여부를 토글하는 인터랙티브 컴포넌트. sub-component(Square, Line)로 시각적 형태를 결정한다",
  intent: "사용자가 하나 이상의 항목을 선택·해제할 수 있게 한다. 테이블 행 선택, 약관 동의, 필터 옵션 등에 사용",
  axes: {
    variant: {
      description: "체크마크의 시각적 형태. sub-component로 선택한다",
      options: {
        "Square (Checkbox.Square)": "사각형 박스 + 체크 아이콘. 테이블·폼의 다중 선택에 사용. 기본",
        "Line (Checkbox.Line)": "배경/보더 없이 체크마크만 표시. 가벼운 선택 표현",
      },
    },
  },
  tokens: {
    "square.unchecked": {
      border: "line.solid",
      background: "background.normal",
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled",
      rationale: "비-palette. 선택 전 중립 상태. border로 영역 인지, hover/pressed는 ::after 오버레이",
    },
    "square.checked": {
      background: "primary.normal",
      icon: "static.white",
      hover: "primary.hover",
      pressed: "primary.pressed",
      disabled: "label.assistive (bg) — 블루 bg 제거, neutral gray로 교체",
      rationale: "palette. primary.normal 배경 위 흰색 체크 아이콘. hover/pressed는 같은 blue 계열로 직접 변경. disabled 시 블루 대신 neutral gray 사용",
    },
    "line.unchecked": {
      icon: "label.disable",
      hover: "없음 (scale 모션으로 피드백)",
      disabled: "label.disable + opacity 0.5",
      rationale: "비-palette. 체크마크가 항상 보임 (disable gray). disabled는 동일 색상 + opacity 0.5로 차별화. hover/pressed bg 없이 버튼 모션(scale.press)으로 피드백",
    },
    "line.checked": {
      icon: "primary.normal",
      hover: "primary.hover (아이콘 색상만 변경)",
      disabled: "label.disable + opacity 0.5",
      rationale: "palette. 체크 아이콘만 primary.normal로 표시. hover 시 아이콘 색상만 변경, bg 없음. disabled는 opacity 0.5로 차별화",
    },
  },
  sizes: {
    description: "size prop에 number(px)를 전달. 기본값 24. CSS custom property로 동적 적용",
    default: {
      size: 24,
      rationale: "기본 사이즈. 모바일 터치 타깃으로 적절. Toss TDS 기본값과 동일",
    },
  },
  states: {
    default: { description: "기본 상태", cursor: "pointer" },
    checked: { description: "선택 상태. 체크 아이콘이 stroke 애니메이션과 함께 등장" },
    indeterminate: { description: "부분 선택. 대시 아이콘 표시. 전체선택에서 일부만 선택된 경우" },
    hover: { description: "unchecked는 ::after 오버레이, checked는 palette 직접 변경" },
    disabled: { description: "::after + interaction.disabled 오버레이" },
    focus: { description: "focus-visible에서만 표시", ring: { color: "primary.normal", width: "border.medium", offset: "spacing.2" } },
  },
  motion: {
    press: {
      scale: "scale.press-sm",
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "press-down은 빠르고 직선적 (80ms). 소형 요소이므로 press-sm 사용",
    },
    release: {
      duration: "duration.expressive",
      easing: "easing.spring",
      rationale: "복귀는 느리고 탄성적 (240ms + overshoot). 쫀득한 느낌",
    },
    checkIn: {
      duration: "duration.normal",
      easing: "easing.spring",
      rationale: "체크 아이콘 등장: stroke-dashoffset 애니메이션 + scale(0.8→1). 그려지는 느낌",
    },
    checkOut: {
      duration: "duration.fast",
      easing: "easing.accelerate",
      rationale: "체크 아이콘 퇴장: opacity + scale. 빠르게 사라짐",
    },
    background: {
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "배경색 전환은 빠르고 자연스럽게",
    },
  },
  anatomy: {
    root: { element: "label", display: "inline-flex", alignItems: "center", gap: "spacing.8", cursor: "pointer" },
    input: { element: "input[type=checkbox]", position: "srOnly", rationale: "시각적으로 숨기되 접근성 유지" },
    control: { element: "span", position: "relative", overflow: "hidden", rationale: "체크박스 시각적 표현 + ::after 오버레이 컨테이너. size는 --dds-checkbox-size CSS custom property로 제어" },
    icon: { element: "svg", rationale: "체크마크 또는 대시 SVG 아이콘. stroke 애니메이션 적용. square는 size의 70%, line은 100%" },
    overlay: { element: "::after", position: "absolute", inset: 0, pointerEvents: "none", rationale: "unchecked hover/pressed + disabled 오버레이" },
    label: { element: "span", typography: "body.sm.regular", color: "label.normal" },
  },
  subComponents: {
    Square: { description: "사각형 박스 + 체크 아이콘. 기본 sub-component", api: "Checkbox.Square" },
    Line: { description: "배경/보더 없이 체크마크만 표시. 가벼운 선택", api: "Checkbox.Line" },
  },
  accessibility: {
    role: "checkbox (semantic input[type=checkbox] 사용 시 자동)",
    keyboard: { Space: "토글", Tab: "포커스 이동" },
    aria: {
      checked: "aria-checked — checked/indeterminate prop에 따라 true/false/mixed",
      disabled: "aria-disabled — disabled prop 시 적용",
    },
    focusVisible: "키보드 탐색 시에만 focus ring 표시. outline + offset 사용",
  },
  constraints: [
    { rule: "label 없는 체크박스는 반드시 aria-label 제공", rationale: "시각적 레이블 없이 체크박스만 있으면 스크린 리더 사용자가 용도를 알 수 없다" },
    { rule: "indeterminate는 프로그래밍적으로만 설정", rationale: "사용자가 직접 indeterminate 상태로 전환할 수 없다. 부모-자식 선택 관계에서만 사용" },
    { rule: "disabled 상태보다 설명 텍스트를 우선 사용", rationale: "disabled는 '왜 안 되는지' 전달하지 못한다" },
  ],
  usage: [
    { title: "테이블 행 선택", description: "Checkbox.Square로 테이블 각 행에 체크박스를 배치하여 다중 선택을 지원한다" },
    { title: "전체 선택", description: "indeterminate 상태를 활용하여 헤더의 전체선택 체크박스가 부분 선택을 표현한다" },
    { title: "약관 동의", description: "Checkbox.Line으로 가벼운 동의 표현. 또는 Checkbox.Square로 명확한 선택 표현" },
    { title: "필터 옵션", description: "Checkbox.Square로 여러 옵션 중 다중 선택" },
    { title: "커스텀 사이즈", description: "size={number}로 px 단위 크기 지정. 기본 24px. 같은 size 값이면 Square와 Line이 동일한 시각적 무게를 갖는다" },
  ],
  dosDonts: [
    { type: "do", description: "테이블 전체선택에서 일부만 선택된 경우 indeterminate 사용" },
    { type: "do", description: "체크박스 옆에 클릭 가능한 label을 함께 제공한다" },
    { type: "dont", description: "단일 선택에 체크박스를 사용하지 않는다 — radio를 사용" },
    { type: "dont", description: "체크박스를 토글 스위치 대신 사용하지 않는다 — 즉시 적용되는 on/off에는 Switch 사용" },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type CheckboxVariant = "square" | "line";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "onChange" | "type"> {
  /** px 단위 크기. 기본값 24 */
  size?: number;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
}

interface InternalCheckboxProps extends CheckboxProps {
  variant: CheckboxVariant;
}

function CheckboxBase({
  variant,
  size = 24,
  checked: controlledChecked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  label,
  disabled,
  className = "",
  style,
  ...rest
}: InternalCheckboxProps) {
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = isControlled ? controlledChecked : internalChecked;

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const handleChange = useCallback(() => {
    if (disabled) return;
    const next = !checked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onChange?.(next);
  }, [checked, disabled, isControlled, onChange]);

  const isActive = checked || indeterminate;

  const cls = [
    "dds-checkbox",
    `dds-checkbox--${variant}`,
    isActive && "dds-checkbox--checked",
    indeterminate && "dds-checkbox--indeterminate",
    disabled && "dds-checkbox--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const cssVars = {
    "--dds-checkbox-size": `${size}px`,
    ...style,
  } as React.CSSProperties;

  return (
    <label className={cls} style={cssVars}>
      <input
        ref={inputRef}
        type="checkbox"
        className="dds-checkbox__input"
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        aria-checked={indeterminate ? "mixed" : checked}
        {...rest}
      />
      <span className="dds-checkbox__control">
        <svg
          className="dds-checkbox__icon"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          {indeterminate ? (
            <line
              className="dds-checkbox__dash"
              x1="3"
              y1="7"
              x2="11"
              y2="7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <polyline
              className="dds-checkbox__check"
              points="3 7.5 5.5 10 11 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </span>
      {label && <span className="dds-checkbox__label">{label}</span>}
    </label>
  );
}

function CheckboxSquare(props: CheckboxProps) {
  return <CheckboxBase variant="square" {...props} />;
}

function CheckboxLine(props: CheckboxProps) {
  return <CheckboxBase variant="line" {...props} />;
}

/** @deprecated variant prop 대신 Checkbox.Square / Checkbox.Line sub-component 사용 */
export function Checkbox(props: CheckboxProps) {
  return <CheckboxSquare {...props} />;
}

Checkbox.Square = CheckboxSquare;
Checkbox.Line = CheckboxLine;

// ── CheckboxGroup ──────────────────────────────────────────

export type CheckboxGroupGap = "compact" | "normal" | "loose";

export interface CheckboxGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 아이템 간 gap. compact=8px, normal=12px, loose=16px */
  gap?: CheckboxGroupGap;
  /** 가로 배치. 기본은 세로 */
  horizontal?: boolean;
  children?: ReactNode;
}

export function CheckboxGroup({
  gap = "normal",
  horizontal = false,
  children,
  className = "",
  ...rest
}: CheckboxGroupProps) {
  const cls = [
    "dds-checkbox-group",
    `dds-checkbox-group--${gap}`,
    horizontal && "dds-checkbox-group--horizontal",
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

Checkbox.Group = CheckboxGroup;
