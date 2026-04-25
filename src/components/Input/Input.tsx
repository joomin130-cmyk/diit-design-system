import { forwardRef, useId, useState, useCallback, useRef, useEffect } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import type { ComponentMeta } from "../meta.js";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Input",
  description: "사용자 텍스트 입력을 받는 폼 요소. variant로 시각적 형태를 결정한다",
  intent: "사용자가 텍스트 정보를 명확하게 입력하고, 입력 상태를 즉시 인지할 수 있게 한다",
  variants: {
    box: {
      description: "사각형 테두리 + 배경. 가장 기본적인 입력 필드",
      tokens: {
        background: "fill.alternative",
        border: "line.solid",
        borderWidth: "border.thin",
        radius: { large: "radius.12", medium: "radius.10", small: "radius.8" },
        rationale: "미세한 회색 배경으로 입력 영역 구분. radius는 Button/IconButton과 동일한 높이-비례 스케일링",
      },
    },
    line: {
      description: "밑줄만 있는 미니멀 스타일. 밀집된 UI에 적합",
      tokens: {
        background: "background.transparent",
        border: "line.solid",
        borderWidth: "border.medium",
        radius: "radius.0",
        rationale: "최소한의 시각적 무게. 좌우 패딩 없이 컴팩트한 구조",
      },
    },
    hero: {
      description: "대형 입력 필드. 시선을 끌어야 하는 단일 입력에 사용",
      tokens: {
        background: "fill.alternative",
        border: "none",
        borderWidth: "border.none",
        radius: "radius.16",
        rationale: "검색, 회원가입 등 페이지의 주요 행동이 입력인 경우. 64px 높이에 맞춰 Button xlarge(radius.16)과 동일",
      },
      sizeOverride: {
        minHeight: 64,
        typography: "heading.sm.regular",
        padding: { vertical: "spacing.16", horizontal: "spacing.24" },
        rationale: "hero는 size prop을 무시하고 자체 사이즈 사용. 페이지 주인공 역할에 맞는 대형 크기",
      },
    },
  },
  tokens: {
    text: {
      value: "label.normal",
      placeholder: "label.assistive",
      label: "label.neutral",
      helperText: "label.assistive",
      error: "status.error",
      disabled: "label.disable",
      rationale: "텍스트 위계: value(normal) > label(neutral) > helper/placeholder(assistive)",
    },
    state: {
      "focus.border": "primary.normal (border-color만 변경, outline 없음)",
      "error.border": "status.error (border-color만 변경, outline 없음)",
      "disabled.overlay": "interaction.disabled (::after)",
      rationale: "포커스/에러는 border-color만 변경하여 미묘한 표현. disabled는 ::after 오버레이 (opacity 사용 금지)",
    },
  },
  sizes: {
    large: {
      minHeight: 56,
      typography: "body.lg.regular",
      labelTypography: "caption.md.regular",
      padding: { vertical: "spacing.14", horizontal: "spacing.16" },
      rationale: "기본 사이즈. 모바일 터치 타깃(56px) 충족. Button xlarge와 동일 높이",
    },
    medium: {
      minHeight: 48,
      typography: "body.sm.regular",
      labelTypography: "caption.md.regular",
      padding: { vertical: "spacing.12", horizontal: "spacing.16" },
      rationale: "Button large(48px)와 동일 높이. 데스크톱 폼에 적합",
    },
    small: {
      minHeight: 36,
      typography: "body.sm.regular",
      labelTypography: "caption.sm.regular",
      padding: { vertical: "spacing.8", horizontal: "spacing.12" },
      rationale: "밀집된 UI용. 테이블 인라인 편집 등",
    },
  },
  states: {
    default: { description: "기본 상태. 테두리 line.solid, 배경 variant별 상이" },
    focus: { description: "입력 활성. border-color만 primary.normal로 변경 (outline 없음, 미묘한 표현)" },
    error: { description: "유효성 실패. border-color만 status.error로 변경. helperText 영역에 에러 메시지" },
    disabled: { description: "비활성. ::after + interaction.disabled 오버레이 + label.disable 텍스트 + pointer-events: none. opacity 사용 금지" },
    readOnly: { description: "읽기 전용. 스타일은 default와 동일하되 편집 불가. cursor: default" },
  },
  motion: {
    stateTransition: {
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "border-color 등 상태 변화는 빠르고 자연스럽게 (80ms). Button의 hover 모션과 동일",
    },
    floatingLabel: {
      duration: "duration.normal",
      easing: "easing.decelerate",
      rationale: "라벨 위치 이동은 등장 모션 패턴 (200ms). 자연스러운 감속",
    },
  },
  subComponents: {
    Clearable: {
      description: "값이 있을 때 X 클리어 버튼을 자동 표시하는 래퍼",
      props: { onClear: "() => void — 클리어 시 콜백" },
      rationale: "가장 빈출하는 right slot 패턴을 내장하여 보일러플레이트 제거",
    },
    Password: {
      description: "비밀번호 보기/숨기 토글을 자동 제공하는 래퍼",
      props: { onVisibilityChange: "(visible: boolean) => void — 토글 시 콜백 (선택)" },
      rationale: "로그인/회원가입 필수 패턴. type 전환을 내부에서 관리",
    },
  },
  anatomy: {
    wrapper: { display: "flex", flexDirection: "column" },
    label: { element: "label", typography: "sizes별 labelTypography 참조", color: "label.neutral", paddingBottom: "spacing.4 (line: spacing.4)" },
    inputContainer: { display: "flex", alignItems: "center", position: "relative", overflow: "hidden" },
    overlay: { element: "::after", position: "absolute", inset: 0, pointerEvents: "none", rationale: "disabled 오버레이 전용. Button/IconButton과 동일한 패턴" },
    prefix: { color: "label.neutral", flexShrink: 0, marginRight: "spacing.4", typography: "field와 동일 (large: body.lg, medium/small: body.sm)" },
    input: { flex: 1, border: "none", outline: "none", background: "transparent", color: "label.normal" },
    suffix: { color: "label.neutral", flexShrink: 0, marginLeft: "spacing.4" },
    rightSlot: { flexShrink: 0, marginLeft: "spacing.8", rationale: "아이콘 버튼, 클리어 버튼 등 커스텀 요소 배치" },
    helperRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
    helperText: { typography: "caption.md.regular", color: "label.assistive (기본) | status.error (에러)", paddingTop: "spacing.4" },
    counter: { typography: "caption.md.regular", color: "label.neutral", flexShrink: 0, rationale: "showCount + maxLength 시 현재/최대 글자수 표시" },
  },
  accessibility: {
    role: "input (semantic HTML <input> 사용 시 자동)",
    label: "label 요소와 htmlFor/id로 연결. label 없으면 aria-label 필수",
    error: "aria-invalid + aria-describedby로 에러 메시지 연결",
    disabled: "aria-disabled",
    required: "aria-required + required 속성",
    focusVisible: "키보드 탐색 시에만 focus ring 표시 (마우스 클릭 시 border-color만 변경)",
  },
  constraints: [
    { rule: "label 없는 인풋은 aria-label 필수", rationale: "스크린 리더가 입력 필드의 목적을 전달할 수 없다" },
    { rule: "에러 상태에서는 반드시 helperText로 에러 메시지 표시", rationale: "빨간 테두리만으로는 '무엇이 잘못됐는지' 전달하지 못한다" },
    { rule: "hero variant는 페이지당 최대 1개", rationale: "대형 인풋이 여러 개이면 시각적 무게가 분산된다" },
    { rule: "disabled보다 readOnly를 우선 고려", rationale: "disabled는 값 복사도 불가. 읽기만 필요하면 readOnly가 적합" },
    { rule: "placeholder를 label 대용으로 사용 금지", rationale: "입력 시작 후 placeholder가 사라지면 목적을 잊는다" },
    { rule: "floating label은 line variant에 사용 금지", rationale: "밑줄만 있는 구조에서 floating label은 공간이 부족하다" },
  ],
  usage: [
    { title: "폼 입력", description: "box variant를 기본으로 사용한다. 명확한 테두리로 입력 영역을 인지시킨다" },
    { title: "인라인 편집", description: "line variant로 테이블 셀, 설정 화면 등 밀집된 UI에서 최소한의 시각적 무게로 입력을 받는다" },
    { title: "검색/회원가입", description: "hero variant로 페이지의 주요 행동이 입력일 때 시선을 집중시킨다" },
    { title: "Prefix / Suffix", description: "금액 입력(₩), 단위 표시(원, kg) 등 입력값의 맥락을 보조한다" },
    { title: "Clearable", description: "Input.Clearable로 텍스트 입력 후 한 번에 지울 수 있는 X 버튼을 자동 제공한다" },
    { title: "Password", description: "Input.Password로 비밀번호 보기/숨기 토글을 자동 제공한다" },
    { title: "Floating Label", description: "labelPosition='floating'으로 라벨이 placeholder 위치에서 시작하여 입력 시 위로 축소 이동한다" },
    { title: "글자수 카운터", description: "showCount + maxLength로 현재/최대 글자수를 helperText 영역에 자동 표시한다" },
  ],
  dosDonts: [
    { type: "do", description: "label과 함께 사용하여 입력 필드의 목적을 명확히 한다" },
    { type: "do", description: "에러 시 helperText로 구체적인 안내 메시지를 제공한다" },
    { type: "do", description: "Input.Clearable로 반복적인 right slot 구성을 줄인다" },
    { type: "dont", description: "placeholder를 label 대용으로 사용하지 않는다" },
    { type: "dont", description: "hero variant를 한 페이지에 2개 이상 사용하지 않는다" },
    { type: "dont", description: "floating label을 line variant에 사용하지 않는다" },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type InputVariant = "box" | "line" | "hero";
export type InputSize = "small" | "medium" | "large";
export type InputLabelPosition = "outside" | "floating";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  variant?: InputVariant;
  size?: InputSize;
  label?: string;
  labelPosition?: InputLabelPosition;
  helperText?: ReactNode;
  hasError?: boolean;
  errorMessage?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  right?: ReactNode;
  showCount?: boolean;
}

// ── Inline SVG Icons ──

function ClearIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 4.5C5.5 4.5 2 10 2 10s3.5 5.5 8 5.5 8-5.5 8-5.5-3.5-5.5-8-5.5Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3 3l14 14M10 4.5c-1.3 0-2.5.4-3.5 1M17.5 8.5C16.3 6.8 13.5 4.5 10 4.5M2 10s1.2-2 3.2-3.5M7.5 12.5a3 3 0 0 0 5-2.5M10 15.5c4.5 0 8-5.5 8-5.5s-.7-1.1-2-2.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ── Base Input ──

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "box",
      size = "large",
      label,
      labelPosition = "outside",
      helperText,
      hasError = false,
      errorMessage,
      disabled = false,
      readOnly = false,
      prefix,
      suffix,
      right,
      showCount = false,
      className = "",
      id: propId,
      maxLength,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      placeholder,
      ...rest
    },
    ref
  ) => {
    const autoId = useId();
    const inputId = propId || autoId;
    const helperId = `${inputId}-helper`;
    const showError = hasError && errorMessage;

    // Floating label state
    const isFloating = labelPosition === "floating" && variant !== "line";
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(
      () => !!(value ?? defaultValue)
    );
    const internalRef = useRef<HTMLInputElement>(null);

    // Sync value prop for controlled inputs
    useEffect(() => {
      if (value !== undefined) {
        setHasValue(value !== "");
      }
    }, [value]);

    // Character count
    const [charCount, setCharCount] = useState(() => {
      const initial = (value ?? defaultValue ?? "") as string;
      return initial.length;
    });

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setHasValue(e.target.value !== "");
        setCharCount(e.target.value.length);
        onChange?.(e);
      },
      [onChange]
    );

    const handleFocus = useCallback(
      (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true);
        onFocus?.(e);
      },
      [onFocus]
    );

    const handleBlur = useCallback(
      (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        onBlur?.(e);
      },
      [onBlur]
    );

    const labelFloated = isFloating && (isFocused || hasValue);

    const wrapperCls = [
      "dds-input",
      `dds-input--${variant}`,
      `dds-input--${size}`,
      hasError && "dds-input--error",
      disabled && "dds-input--disabled",
      readOnly && "dds-input--readonly",
      isFloating && "dds-input--floating",
      labelFloated && "dds-input--label-floated",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const showHelper = showError || helperText;
    const showCounter = showCount && maxLength !== undefined;
    const showBottomRow = showHelper || showCounter;

    const labelCls = [
      "dds-input__label",
      size === "small" && "dds-input__label--sm",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={wrapperCls}>
        {/* Outside label */}
        {label && !isFloating && (
          <label className={labelCls} htmlFor={inputId}>
            {label}
          </label>
        )}

        <div className="dds-input__container">
          {/* Floating label (inside container) */}
          {label && isFloating && (
            <label
              className={`${labelCls} dds-input__label--floating`}
              htmlFor={inputId}
            >
              {label}
            </label>
          )}

          {prefix && <span className="dds-input__prefix">{prefix}</span>}

          <input
            ref={ref || internalRef}
            id={inputId}
            className="dds-input__field"
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={hasError || undefined}
            aria-describedby={showBottomRow ? helperId : undefined}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={isFloating ? undefined : placeholder}
            {...rest}
          />

          {suffix && <span className="dds-input__suffix">{suffix}</span>}
          {right && <span className="dds-input__right">{right}</span>}
        </div>

        {showBottomRow && (
          <div id={helperId} className="dds-input__bottom">
            <span className={`dds-input__helper ${showError ? "dds-input__helper--error" : ""}`}>
              {showError ? errorMessage : helperText}
            </span>
            {showCounter && (
              <span className="dds-input__counter">
                {charCount}/{maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

// ── Input.Clearable ──

export interface InputClearableProps extends InputProps {
  onClear?: () => void;
}

export const InputClearable = forwardRef<HTMLInputElement, InputClearableProps>(
  ({ onClear, value, defaultValue, onChange, disabled, ...rest }, ref) => {
    const [internalValue, setInternalValue] = useState(
      () => ((value ?? defaultValue ?? "") as string)
    );
    const isControlled = value !== undefined;
    const currentValue = isControlled ? (value as string) : internalValue;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) setInternalValue(e.target.value);
        onChange?.(e);
      },
      [isControlled, onChange]
    );

    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = ref || inputRef;

    const handleClear = useCallback(() => {
      if (!isControlled) setInternalValue("");
      onClear?.();
      // Focus back to input
      const el = (mergedRef as React.RefObject<HTMLInputElement>).current;
      el?.focus();
    }, [isControlled, onClear, mergedRef]);

    const clearButton = currentValue && !disabled ? (
      <button
        type="button"
        className="dds-input__clear-btn"
        onClick={handleClear}
        aria-label="입력 지우기"
        tabIndex={-1}
      >
        <ClearIcon />
      </button>
    ) : null;

    return (
      <Input
        ref={mergedRef}
        value={isControlled ? value : internalValue}
        onChange={handleChange}
        disabled={disabled}
        right={clearButton}
        {...rest}
      />
    );
  }
);

InputClearable.displayName = "Input.Clearable";

// ── Input.Password ──

export interface InputPasswordProps extends Omit<InputProps, "type"> {
  onVisibilityChange?: (visible: boolean) => void;
}

export const InputPassword = forwardRef<HTMLInputElement, InputPasswordProps>(
  ({ onVisibilityChange, disabled, ...rest }, ref) => {
    const [visible, setVisible] = useState(false);

    const handleToggle = useCallback(() => {
      const next = !visible;
      setVisible(next);
      onVisibilityChange?.(next);
    }, [visible, onVisibilityChange]);

    const toggleButton = (
      <button
        type="button"
        className="dds-input__toggle-btn"
        onClick={handleToggle}
        aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
        tabIndex={-1}
        disabled={disabled}
      >
        {visible ? <EyeIcon /> : <EyeOffIcon />}
      </button>
    );

    return (
      <Input
        ref={ref}
        type={visible ? "text" : "password"}
        disabled={disabled}
        right={toggleButton}
        {...rest}
      />
    );
  }
);

InputPassword.displayName = "Input.Password";
