import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from "react";
import type { ComponentMeta } from "../meta.js";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "SegmentedControl",
  description:
    "동일 맥락의 뷰·모드를 전환하는 탭형 선택 컴포넌트. 선택된 아이템에 슬라이딩 인디케이터가 표시된다",
  intent:
    "사용자가 관련된 2~5개 옵션 중 하나를 빠르게 전환할 수 있게 한다. 현재 선택 상태를 명확히 시각적으로 전달한다",
  axes: {
    size: {
      description: "높이와 텍스트 크기를 결정한다",
      options: {
        small: "밀집된 UI. 36px 높이",
        large: "여유 있는 UI. 44px 높이",
      },
    },
    alignment: {
      description: "아이템 너비 결정 방식",
      options: {
        fixed: "모든 아이템이 동일한 너비. 기본값",
        fluid: "아이템 너비가 콘텐츠에 맞춤. 컨테이너를 넘으면 가로 스크롤",
      },
    },
  },
  tokens: {
    container: {
      background: "fill.normal",
      radius: "radius.10",
      rationale:
        "컨테이너는 fill.normal(6% grey) 배경으로 영역감을 제공하고, 라운드로 부드러운 인상",
    },
    indicator: {
      background: "background.elevated",
      elevation: "elevation.low",
      radius: "radius.8",
      rationale:
        "선택된 아이템의 인디케이터는 흰색 배경 + 그림자로 부유감을 표현",
    },
    item: {
      text: {
        default: "label.neutral",
        selected: "label.normal",
      },
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      rationale:
        "비선택 아이템은 neutral 톤, 선택 시 normal로 강조. 비-palette이므로 ::after 오버레이",
    },
    disabled: {
      overlay: "interaction.disabled",
      rationale: "공통 disabled 패턴",
    },
  },
  sizes: {
    small: {
      typography: "sub-body.sm.medium",
      height: 36,
      padding: { vertical: "spacing.4", horizontal: "spacing.4" },
      itemPadding: { vertical: "spacing.0", horizontal: "spacing.12" },
      indicatorInset: 4,
      rationale: "밀집된 UI에서 사용. sub-body.sm 크기",
    },
    large: {
      typography: "body.sm.medium",
      height: 44,
      padding: { vertical: "spacing.4", horizontal: "spacing.4" },
      itemPadding: { vertical: "spacing.0", horizontal: "spacing.16" },
      indicatorInset: 4,
      rationale: "여유 있는 UI에서 사용. body.sm 크기",
    },
  },
  motion: {
    indicator: {
      duration: "duration.slow",
      easing: "easing.decelerate",
      rationale:
        "인디케이터 슬라이딩은 decelerate easing + slow duration으로 부드럽게 감속하며 안착. 오버슈트 없음. 300ms",
    },
    press: {
      scale: "scale.press-sm",
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "아이템 클릭 시 작은 scale 피드백",
    },
    release: {
      duration: "duration.slow",
      easing: "easing.decelerate",
      rationale: "복귀는 부드럽게 감속. 300ms",
    },
  },
  anatomy: {
    container: {
      element: "div[role=radiogroup]",
      display: "inline-flex",
      position: "relative",
      overflow: "hidden",
    },
    indicator: {
      element: "div",
      position: "absolute",
      rationale: "선택된 아이템 뒤에 슬라이딩하는 흰색 배경",
    },
    item: {
      element: "button[role=radio]",
      position: "relative",
      zIndex: 1,
    },
    scrollContainer: {
      element: "div",
      overflowX: "auto",
      rationale: "fluid alignment에서 가로 스크롤 지원",
    },
    scrollIndicator: {
      element: "button",
      position: "absolute",
      rationale: "스크롤 시 첫 아이템이 가려지면 왼쪽 화살표 버튼 표시",
    },
  },
  subComponents: {
    "SegmentedControl.Item": {
      description: "SegmentedControl의 개별 선택 아이템",
      props: {
        children: "ReactNode — 라벨 텍스트",
        value: "string — 선택 시 onChange에 전달되는 값",
      },
    },
  },
  accessibility: {
    role: "radiogroup (컨테이너) + radio (각 아이템)",
    keyboard: {
      ArrowLeft: "이전 아이템으로 이동",
      ArrowRight: "다음 아이템으로 이동",
      Home: "첫 번째 아이템으로 이동",
      End: "마지막 아이템으로 이동",
    },
    aria: {
      checked: "aria-checked — 선택된 아이템에 true",
    },
    focusVisible: "키보드 탐색 시에만 focus ring 표시",
  },
  constraints: [
    {
      rule: "아이템은 2~5개 사이로 사용",
      rationale: "1개는 의미 없고, 6개 이상은 탭 UI를 권장",
    },
    {
      rule: "아이템 라벨은 간결하게 (2~4글자 권장)",
      rationale: "긴 라벨은 가독성을 해치고 고정 너비에서 잘림",
    },
    {
      rule: "disabled 상태는 전체 컨트롤에만 적용",
      rationale: "개별 아이템 비활성화는 선택지 혼란을 야기",
    },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type SegmentedControlSize = "small" | "large";
export type SegmentedControlAlignment = "fixed" | "fluid";

export interface SegmentedControlProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  children: ReactNode;
  size?: SegmentedControlSize;
  alignment?: SegmentedControlAlignment;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

export interface SegmentedControlItemProps
  extends Omit<HTMLAttributes<HTMLButtonElement>, "value"> {
  children: ReactNode;
  value: string;
}

// ── Context ──
interface SegmentedControlContextValue {
  selectedValue: string;
  size: SegmentedControlSize;
  alignment: SegmentedControlAlignment;
  disabled: boolean;
  onSelect: (value: string) => void;
  registerItem: (value: string, el: HTMLButtonElement | null) => void;
}

const SegmentedControlContext =
  createContext<SegmentedControlContextValue | null>(null);

// ── Item ──
export function SegmentedControlItem({
  children,
  value,
  className = "",
  ...rest
}: SegmentedControlItemProps) {
  const ctx = useContext(SegmentedControlContext);
  if (!ctx) throw new Error("SegmentedControl.Item must be used inside SegmentedControl");

  const { selectedValue, size, disabled, onSelect, registerItem } = ctx;
  const isSelected = selectedValue === value;

  // callback ref: DOM attach 시점에 즉시 등록 (useEffect 타이밍 이슈 방지)
  const callbackRef = useCallback(
    (el: HTMLButtonElement | null) => {
      registerItem(value, el);
    },
    [value, registerItem],
  );

  const cls = [
    "dds-sc__item",
    `dds-sc__item--${size}`,
    isSelected && "dds-sc__item--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={callbackRef}
      type="button"
      role="radio"
      aria-checked={isSelected}
      tabIndex={isSelected ? 0 : -1}
      className={cls}
      disabled={disabled}
      onClick={() => onSelect(value)}
      {...rest}
    >
      <span className="dds-sc__item-label">{children}</span>
    </button>
  );
}

// ── Main ──
export function SegmentedControl({
  children,
  size = "small",
  alignment = "fixed",
  value: controlledValue,
  defaultValue,
  onChange,
  disabled = false,
  className = "",
  ...rest
}: SegmentedControlProps) {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const selectedValue = isControlled ? controlledValue : internalValue;

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

  // scroll state
  const [showScrollLeft, setShowScrollLeft] = useState(false);

  const onSelect = useCallback(
    (val: string) => {
      if (disabled) return;
      if (!isControlled) setInternalValue(val);
      onChange?.(val);
    },
    [disabled, isControlled, onChange],
  );

  // 선택 변경 시 fluid에서 선택된 아이템이 보이도록 스크롤
  useEffect(() => {
    if (alignment !== "fluid") return;
    const track = trackRef.current;
    const el = itemsRef.current.get(selectedValue);
    if (!track || !el) return;

    const trackRect = track.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    // 아이템이 track 밖이면 스크롤
    if (elRect.left < trackRect.left) {
      track.scrollBy({ left: elRect.left - trackRect.left, behavior: "smooth" });
    } else if (elRect.right > trackRect.right) {
      track.scrollBy({ left: elRect.right - trackRect.right, behavior: "smooth" });
    }
  }, [selectedValue, alignment]);

  // Update indicator position — offsetLeft 기준 (content 좌표, 스크롤과 함께 이동)
  const updateIndicator = useCallback(() => {
    const track = trackRef.current;
    if (!track || !selectedValue) return;

    const selectedEl = itemsRef.current.get(selectedValue);
    if (!selectedEl) return;

    setIndicatorStyle({
      width: selectedEl.offsetWidth,
      transform: `translateX(${selectedEl.offsetLeft}px)`,
    });
  }, [selectedValue]);

  // ref로 최신 updateIndicator를 참조 — registerItem에서 호출 가능
  const updateRef = useRef(updateIndicator);
  updateRef.current = updateIndicator;

  const registerItem = useCallback(
    (val: string, el: HTMLButtonElement | null) => {
      if (el) {
        itemsRef.current.set(val, el);
      } else {
        itemsRef.current.delete(val);
      }
      // 아이템 등록 시 인디케이터 위치 재계산 — microtask로 defer하여 부모 ref 설정 후 실행
      queueMicrotask(() => updateRef.current());
    },
    [],
  );

  useEffect(() => {
    updateIndicator();
  }, [updateIndicator, size, alignment]);

  // ResizeObserver for dynamic layout
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(() => updateIndicator());
    ro.observe(track);
    return () => ro.disconnect();
  }, [updateIndicator]);

  // Scroll detection for fluid
  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setShowScrollLeft(track.scrollLeft > 0);
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const items = Array.from(itemsRef.current.entries());
      const currentIdx = items.findIndex(([v]) => v === selectedValue);
      if (currentIdx === -1) return;

      let nextIdx: number | null = null;

      switch (e.key) {
        case "ArrowRight":
          nextIdx = (currentIdx + 1) % items.length;
          break;
        case "ArrowLeft":
          nextIdx = (currentIdx - 1 + items.length) % items.length;
          break;
        case "Home":
          nextIdx = 0;
          break;
        case "End":
          nextIdx = items.length - 1;
          break;
        default:
          return;
      }

      e.preventDefault();
      const [nextValue, nextEl] = items[nextIdx];
      onSelect(nextValue);
      nextEl?.focus();
    },
    [selectedValue, onSelect],
  );

  const scrollToStart = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "smooth" });
  }, []);

  const cls = [
    "dds-sc",
    `dds-sc--${size}`,
    `dds-sc--${alignment}`,
    disabled && "dds-sc--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={containerRef}
      className={cls}
      role="radiogroup"
      aria-disabled={disabled || undefined}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {/* Scroll left button */}
      {alignment === "fluid" && showScrollLeft && (
        <button
          type="button"
          className="dds-sc__scroll-btn"
          aria-label="처음으로 스크롤"
          tabIndex={-1}
          onClick={scrollToStart}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 12L6 8l4-4" />
          </svg>
        </button>
      )}

      <div
        ref={trackRef}
        className="dds-sc__track"
        onScroll={handleScroll}
      >
        {/* Content wrapper — position: relative로 indicator의 absolute 기준점.
            스크롤 시 이 wrapper 전체가 이동하므로 indicator도 함께 이동 */}
        <div className="dds-sc__content">
          <div
            className="dds-sc__indicator"
            style={indicatorStyle}
          />
          <SegmentedControlContext.Provider
            value={{
              selectedValue,
              size,
              alignment,
              disabled,
              onSelect,
              registerItem,
            }}
          >
            {children}
          </SegmentedControlContext.Provider>
        </div>
      </div>
    </div>
  );
}

// Compound component pattern
SegmentedControl.Item = SegmentedControlItem;
