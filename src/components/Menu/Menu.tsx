import {
  type ReactNode,
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";
import {
  useFloating,
  useClick,
  useDismiss,
  useInteractions,
  useRole,
  offset,
  flip,
  shift,
  autoUpdate,
  FloatingPortal,
  FloatingFocusManager,
  type Placement,
} from "@floating-ui/react";
import type { ComponentMeta } from "../meta.js";
import { usePanelTransition } from "../_shared/usePanelTransition.js";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Menu",
  description:
    "컨텍스트 드롭다운 메뉴. 필터·선택 등 사용자가 옵션을 골라야 할 때 트리거 아래에 띄운다",
  intent:
    "사용자가 현재 맥락에서 벗어나지 않고 관련 옵션을 빠르게 선택할 수 있게 한다",
  tokens: {
    surface: {
      background: "rgba(255, 255, 255, 0.8)",
      blur: "backdrop-filter: blur(30px)",
      shadow: "0px 16px 60px rgba(0, 27, 55, 0.1)",
      border: "1px solid rgba(253, 253, 255, 0.75)",
      radius: "radius.20",
      rationale:
        "80% 투명도 + 30px 블러로 프로스트 글래스 효과. 60px 확산의 부드러운 블루틴트 쉐도우. Toss 레퍼런스 기반",
    },
    text: {
      item: "label.normal",
      "item.icon": "label.alternative",
      "item.danger": "error.normal",
      header: "label.assistive",
      checkIcon: "primary.normal",
      separator: "line.normal",
      rationale:
        "item은 normal(11:1), 아이콘은 alternative(3.5:1)로 텍스트보다 약하게. header는 assistive로 섹션 힌트. danger는 error.normal로 위험 행동 강조",
    },
    interaction: {
      hover: "interaction.hover (::after overlay)",
      pressed: "interaction.pressed (::after overlay)",
      disabled: "interaction.disabled (::after overlay)",
      "danger.hover": "error.weak-bg (::after overlay)",
      "danger.pressed": "error.weak-bg-pressed (::after overlay)",
      rationale:
        "기본 아이템은 비-palette 중립 오버레이. danger 아이템은 error 계열 오버레이로 위험 맥락 유지",
    },
  },
  sizes: {
    description: "Menu는 size variant가 없다. 요소별 고정 사이즈는 anatomy에서 정의",
  },
  motion: {
    open: {
      duration: "duration.slow",
      easing: "easing.decelerate",
      rationale:
        "300ms + 감속 커브로 부드러운 등장. scale(0.75→1) + opacity(0→1). transform-origin이 placement에 따라 모서리를 기준으로 펼쳐짐",
    },
    close: {
      duration: "duration.expressive",
      easing: "easing.default",
      rationale:
        "240ms + default 커브로 열림의 부드러운 역재생. scale 1→0.75로 bottom-left 원점까지 축소되어 '나온 곳으로 되돌아가는' 느낌. 이전 80ms close는 너무 경쾌해 단절감이 있었음",
    },
    itemHover: {
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "::after 오버레이 배경 전환. 80ms로 빠른 피드백",
    },
    itemPress: {
      scale: "scale.press",
      duration: "duration.fast",
      easing: "easing.default",
      rationale: "press-down은 빠르고 직선적 (80ms). Toss 레퍼런스 기반 scale + overlay flash",
    },
    itemRelease: {
      duration: "duration.expressive",
      easing: "easing.spring",
      rationale: "복귀는 느리고 탄성적 (240ms + overshoot). 쫀득한 느낌",
    },
  },
  subComponents: {
    Trigger: {
      description:
        "메뉴를 열고 닫는 트리거. children에 클릭 핸들러와 aria 속성을 주입한다",
    },
    Content: {
      description:
        "플로팅 드롭다운 패널. placement를 결정한다. Floating UI로 위치 계산",
    },
    Item: {
      description:
        "기본 메뉴 아이템. 클릭 시 onSelect 실행 후 메뉴가 닫힌다",
    },
    CheckItem: {
      description:
        "체크 표시가 있는 메뉴 아이템. 다중 선택 필터에 사용. 선택해도 메뉴가 닫히지 않는다",
    },
    Header: {
      description: "드롭다운 상단의 설명 텍스트. 섹션 힌트 역할",
    },
    Separator: {
      description: "아이템 그룹 사이의 구분선",
    },
  },
  anatomy: {
    trigger: {
      element: "children clone",
      aria: "aria-haspopup='menu', aria-expanded",
    },
    content: {
      element: "div",
      role: "menu",
      position: "Floating UI (autoUpdate, flip, shift, offset)",
      background: "rgba(255,255,255,0.8) + blur(30px)",
      minWidth: 180,
      maxWidth: "66vw",
      maxHeight: "60vh",
      paddingVertical: "spacing.8",
      radius: "radius.20",
    },
    item: {
      element: "div",
      role: "menuitem",
      overlay: "::after (hover/pressed/disabled)",
      icon: "optional leading icon (ReactNode | src URL), color: label.alternative",
      minHeight: 44,
      padding: "spacing.8 spacing.16",
      typography: "body.md.regular",
      iconSize: 20,
      gap: "spacing.10",
    },
    checkItem: {
      element: "div",
      role: "menuitemcheckbox",
      checkIcon: "inline SVG 20×20, primary.normal",
      minHeight: 44,
      padding: "spacing.8 spacing.16",
      typography: "body.md.regular",
    },
    header: {
      element: "div",
      role: "presentation",
      padding: "spacing.8 spacing.16",
      typography: "caption.md.medium",
    },
    separator: {
      element: "div",
      role: "separator",
      height: 1,
      marginVertical: "spacing.4",
    },
  },
  accessibility: {
    role: "Content: menu, Item: menuitem, CheckItem: menuitemcheckbox",
    keyboard: {
      ArrowDown: "다음 아이템으로 포커스 이동",
      ArrowUp: "이전 아이템으로 포커스 이동",
      Enter: "현재 아이템 선택 실행",
      Space: "현재 아이템 선택 실행",
      Escape: "메뉴 닫기 + 트리거로 포커스 복귀",
      Home: "첫 번째 아이템으로 이동",
      End: "마지막 아이템으로 이동",
    },
    aria: {
      haspopup: "Trigger에 aria-haspopup='menu'",
      expanded: "Trigger에 aria-expanded (open 상태 반영)",
      checked: "CheckItem에 aria-checked (checked 상태 반영)",
    },
    focusVisible: "키보드 탐색 시 아이템에 focus ring 표시",
  },
  constraints: [
    {
      rule: "메뉴 패널은 반드시 backdrop-filter: blur(30px) 포함",
      rationale: "반투명 배경은 블러 없이 사용 시 콘텐츠가 직접 비쳐 가독성이 떨어진다",
    },
    {
      rule: "Content의 elevation은 부모 컨텍스트보다 높아야 한다",
      rationale: "플로팅 패널은 시각적 계층 위반 시 배경과 구분되지 않는다",
    },
    {
      rule: "CheckItem은 반드시 checked + onCheckedChange로 제어한다",
      rationale: "비제어 체크 상태는 외부 데이터와 동기화 불가",
    },
    {
      rule: "메뉴 아이템의 press 모션은 scale(0.96) + ::after overlay 조합으로 제한",
      rationale:
        "Toss 레퍼런스 기반. press-down은 fast(80ms) + default, release는 expressive(240ms) + spring으로 비대칭",
    },
  ],
  usage: [
    {
      title: "Filter dropdown",
      description:
        "목록 상단의 필터 칩과 결합. CheckItem으로 다중 선택 후 메뉴가 유지된다",
    },
    {
      title: "Page size selector",
      description:
        "20개씩/50개씩/100개씩 같은 단일 선택. CheckItem + 라디오 패턴으로 구현",
    },
    {
      title: "Context action menu",
      description:
        "우클릭/더보기 버튼에서 열리는 액션 목록. Item의 onSelect로 각 행동 실행",
    },
  ],
  dosDonts: [
    {
      type: "do",
      description: "필터 메뉴에는 Header로 맥락을 제공한다",
    },
    {
      type: "do",
      description:
        "삭제 등 위험 행동은 color='danger'로 시각적 경고를 제공한다",
    },
    {
      type: "dont",
      description:
        "메뉴 아이템이 10개를 초과하면 별도 페이지나 모달로 전환한다",
    },
    {
      type: "dont",
      description: "메뉴 내부에 또 다른 메뉴(중첩)를 배치하지 않는다",
    },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

/* ================================================================
 *  Types
 * ================================================================ */

export type MenuPlacement =
  | "top" | "top-start" | "top-end"
  | "bottom" | "bottom-start" | "bottom-end"
  | "left" | "left-start" | "left-end"
  | "right" | "right-start" | "right-end";

export interface MenuProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  children: ReactNode;
}

export interface MenuTriggerProps {
  children: ReactNode;
}

export interface MenuContentProps {
  placement?: MenuPlacement;
  className?: string;
  children: ReactNode;
}

export type MenuItemColor = "default" | "danger";

export interface MenuItemProps {
  onSelect?: () => void;
  disabled?: boolean;
  color?: MenuItemColor;
  icon?: ReactNode;
  src?: string;
  /** 오른쪽 영역 (아이콘, 뱃지, 단축키 등) */
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

export interface MenuCheckItemProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export interface MenuHeaderProps {
  children: ReactNode;
}

/* ================================================================
 *  Context
 * ================================================================ */

interface MenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  getReferenceProps: (props?: Record<string, unknown>) => Record<string, unknown>;
  getFloatingProps: (props?: Record<string, unknown>) => Record<string, unknown>;
  refs: ReturnType<typeof useFloating>["refs"];
  floatingStyles: React.CSSProperties;
  context: ReturnType<typeof useFloating>["context"];
  isPositioned: boolean;
  placement: Placement;
  setPlacement: (p: Placement) => void;
}

const MenuContext = createContext<MenuContextValue | null>(null);

function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("Menu sub-components must be used within <Menu>");
  return ctx;
}

/* ================================================================
 *  Menu (Root) — Floating UI 기반
 * ================================================================ */

function MenuRoot({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
}: MenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      controlledOnOpenChange?.(next);
    },
    [isControlled, controlledOnOpenChange],
  );

  const [floatingPlacement, setFloatingPlacement] = useState<Placement>("bottom-start");

  // ── Floating UI core ──
  const floating = useFloating({
    open,
    onOpenChange: handleOpenChange,
    placement: floatingPlacement,
    middleware: [offset(4), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(floating.context);
  const dismiss = useDismiss(floating.context);
  const role = useRole(floating.context, { role: "menu" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  return (
    <MenuContext.Provider
      value={{
        open,
        onOpenChange: handleOpenChange,
        getReferenceProps,
        getFloatingProps,
        refs: floating.refs,
        floatingStyles: floating.floatingStyles,
        context: floating.context,
        isPositioned: floating.isPositioned,
        placement: floating.placement,
        setPlacement: setFloatingPlacement,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}

/* ================================================================
 *  Menu.Trigger
 * ================================================================ */

function MenuTrigger({ children }: MenuTriggerProps) {
  const { refs, getReferenceProps } = useMenu();

  return (
    <div
      ref={refs.setReference}
      style={{ display: "inline-block" }}
      {...getReferenceProps()}
    >
      {children}
    </div>
  );
}

/* ================================================================
 *  Menu.Content
 * ================================================================ */

function MenuContent({
  placement = "bottom-start",
  className = "",
  children,
}: MenuContentProps) {
  const { open, refs, floatingStyles, getFloatingProps, context, isPositioned, setPlacement } = useMenu();

  // 공용 훅: Floating UI가 위치를 측정한 뒤에만 --open 클래스를 플립
  // (첫 open 시 좌측 상단에서 날아오는 버그 방지 — 두 번째 open과 동일하게 동작)
  const { visible, open: mounted, closing } = usePanelTransition({
    open,
    isPositioned,
  });

  // placement prop을 Floating UI에 동기화
  useEffect(() => {
    setPlacement(placement as Placement);
  }, [placement, setPlacement]);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const activeIndexRef = useRef(-1);

  // 패널 열릴 때 keyboard nav 인덱스 초기화
  useEffect(() => {
    if (open) activeIndexRef.current = -1;
  }, [open]);

  // ── Keyboard navigation ──
  const focusItem = useCallback((index: number) => {
    const items = itemsRef.current.filter(Boolean);
    if (index < 0 || index >= items.length) return;
    activeIndexRef.current = index;
    items[index]?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const items = itemsRef.current.filter(Boolean);
      const count = items.length;
      if (count === 0) return;

      switch (e.key) {
        case "ArrowDown": {
          e.preventDefault();
          let next = activeIndexRef.current + 1;
          if (next >= count) next = 0;
          focusItem(next);
          break;
        }
        case "ArrowUp": {
          e.preventDefault();
          let prev = activeIndexRef.current - 1;
          if (prev < 0) prev = count - 1;
          focusItem(prev);
          break;
        }
        case "Home": {
          e.preventDefault();
          focusItem(0);
          break;
        }
        case "End": {
          e.preventDefault();
          focusItem(count - 1);
          break;
        }
        // Escape is handled by useDismiss
      }
    },
    [focusItem],
  );

  // ── Register items for keyboard nav ──
  const registerItem = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    if (!itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      itemsRef.current = [];
    }
  }, [visible, children]);

  if (!visible && !closing) return null;

  // ── Transform origin based on actual placement from Floating UI ──
  // 원칙: 패널의 scale 원점은 트리거와 가장 가까운 모서리.
  // 그래야 트리거에서 피어오르듯 자연스럽게 펼쳐진다 (Radix/shadcn/Apple HIG 표준)
  const transformOriginMap: Record<string, string> = {
    "top": "bottom center",
    "top-start": "bottom left",
    "top-end": "bottom right",
    "bottom": "top center",
    "bottom-start": "top left",
    "bottom-end": "top right",
    "left": "right center",
    "left-start": "right top",
    "left-end": "right bottom",
    "right": "left center",
    "right-start": "left top",
    "right-end": "left bottom",
  };

  const isOpen = mounted && !closing;

  const contentCls = [
    "dds-menu__content",
    isOpen && "dds-menu__content--open",
    closing && "dds-menu__content--closing",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const actualPlacement = context.placement || placement;

  // scale은 transform에 직접 조립. CSS 'scale' 개별 속성은 translate와
  // 합성 순서가 scale*translate가 되어 translate 값 자체가 스케일되는
  // 문제가 있음 (top-left가 (X, Y) → (X*S, Y*S)로 이동). transform: translate()
  // scale()로 한 번에 쓰면 오른쪽부터 적용돼서 로컬 (0,0)이 항상 (X, Y)로 유지됨.
  const scaleVal = closing ? 0.75 : mounted ? 1 : 0.75;
  const baseTransform = floatingStyles.transform || "";
  const composedTransform = `${baseTransform} scale(${scaleVal})`;

  return (
    <FloatingPortal>
      <FloatingFocusManager context={context} modal={false}>
        <div
          ref={refs.setFloating}
          className={contentCls}
          style={{
            ...floatingStyles,
            transform: composedTransform,
            transformOrigin: transformOriginMap[actualPlacement] || "top left",
          }}
          {...getFloatingProps({
            onKeyDown: handleKeyDown,
          })}
        >
          <MenuItemsContext.Provider value={registerItem}>
            {children}
          </MenuItemsContext.Provider>
        </div>
      </FloatingFocusManager>
    </FloatingPortal>
  );
}

/* ================================================================
 *  Item registration context
 * ================================================================ */

const MenuItemsContext = createContext<((el: HTMLDivElement | null) => void) | null>(null);

/* ================================================================
 *  Menu.Item
 * ================================================================ */

function MenuItem({
  onSelect,
  disabled = false,
  color = "default",
  icon,
  src,
  right,
  children,
  className = "",
}: MenuItemProps) {
  const { onOpenChange } = useMenu();
  const registerItem = useContext(MenuItemsContext);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!disabled && ref.current) {
      registerItem?.(ref.current);
    }
  }, [disabled, registerItem]);

  const handleClick = () => {
    if (disabled) return;
    onSelect?.();
    onOpenChange(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const iconNode = src ? (
    <span className="dds-menu__item-icon">
      <img src={src} alt="" aria-hidden="true" />
    </span>
  ) : icon ? (
    <span className="dds-menu__item-icon">{icon}</span>
  ) : null;

  const cls = [
    "dds-menu__item",
    color === "danger" && "dds-menu__item--danger",
    disabled && "dds-menu__item--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={cls}
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {iconNode}
      <span className="dds-menu__item-label">{children}</span>
      {right && <span className="dds-menu__item-right">{right}</span>}
    </div>
  );
}

/* ================================================================
 *  Menu.CheckItem
 * ================================================================ */

const CheckIcon = () => (
  <svg
    className="dds-menu__check-svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 10.5L8 14.5L16 6.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function MenuCheckItem({
  checked = false,
  onCheckedChange,
  disabled = false,
  children,
  className = "",
}: MenuCheckItemProps) {
  const registerItem = useContext(MenuItemsContext);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!disabled && ref.current) {
      registerItem?.(ref.current);
    }
  }, [disabled, registerItem]);

  const handleClick = () => {
    if (disabled) return;
    onCheckedChange?.(!checked);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const cls = [
    "dds-menu__check-item",
    checked && "dds-menu__check-item--checked",
    disabled && "dds-menu__check-item--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={cls}
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <span className="dds-menu__check-icon">
        {checked && <CheckIcon />}
      </span>
      <span className="dds-menu__check-label">{children}</span>
    </div>
  );
}

/* ================================================================
 *  Menu.Header
 * ================================================================ */

function MenuHeader({ children }: MenuHeaderProps) {
  return (
    <div className="dds-menu__header" role="presentation">
      {children}
    </div>
  );
}

/* ================================================================
 *  Menu.Separator
 * ================================================================ */

function MenuSeparator() {
  return <div className="dds-menu__separator" role="separator" />;
}

/* ================================================================
 *  Compound export
 * ================================================================ */

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Item: MenuItem,
  CheckItem: MenuCheckItem,
  Header: MenuHeader,
  Separator: MenuSeparator,
});
