import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import "./FilterButton.css";
// ── Spec ──────────────────────────────────────────────────────
export const meta = {
    name: "FilterButton",
    description: "pill 형태의 드롭다운 트리거. 현재 선택값을 표시하고 클릭 시 Menu를 열어 옵션을 바꾼다",
    intent: "목록 상단의 필터링·상태 변경처럼 '현재 선택값'을 작고 명확하게 드러내면서 한 번의 클릭으로 옵션을 바꿀 수 있게 한다",
    axes: {
        tone: {
            description: "선택값이 가지는 의미 색상. 기본 필터는 neutral, 선택된 필터나 상태값 표시는 palette tone으로 교체",
            options: {
                neutral: "선택 전/범용 필터. fill.normal + label.neutral. 비-palette (::after 오버레이)",
                primary: "선택된 필터 또는 정보 톤. primary.weak-bg + primary.weak-text",
                warning: "주의·대기 상태값. warning.weak-bg + warning.weak-text",
                success: "긍정·완료 상태값. success.weak-bg + success.weak-text",
                danger: "위험·거절 상태값. error.weak-bg + error.weak-text",
            },
        },
    },
    tokens: {
        neutral: {
            background: "fill.normal",
            text: "label.neutral",
            caret: "label.alternative",
            hover: "interaction.hover (::after overlay)",
            pressed: "interaction.pressed (::after overlay)",
            open: "interaction.pressed (::after overlay) — 메뉴가 열려있는 동안 유지",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "비-palette. fill.normal(6% grey) 배경 + label.neutral 라벨. 선택되지 않은 필터 칩의 기본값",
        },
        primary: {
            background: "primary.weak-bg",
            text: "primary.weak-text",
            caret: "primary.normal",
            hover: "primary.weak-bg-hover (직접 background 변경)",
            pressed: "primary.weak-bg-pressed (직접 background 변경)",
            open: "primary.weak-bg-pressed",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "palette. 선택된 필터를 primary 색상의 8% 배경 + AA 보장 텍스트로 강조. 메뉴가 열리면 16%로 진해짐",
        },
        warning: {
            background: "warning.weak-bg",
            text: "warning.weak-text",
            caret: "warning.normal",
            hover: "warning.weak-bg-hover",
            pressed: "warning.weak-bg-pressed",
            open: "warning.weak-bg-pressed",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "palette. 상태값이 주의/대기일 때의 orange 계열. 이미지의 '요청됨' 케이스",
        },
        success: {
            background: "success.weak-bg",
            text: "success.weak-text",
            caret: "success.normal",
            hover: "success.weak-bg-hover",
            pressed: "success.weak-bg-pressed",
            open: "success.weak-bg-pressed",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "palette. 상태값이 완료/긍정일 때의 green 계열. 이미지의 '발송됨' 케이스",
        },
        danger: {
            background: "error.weak-bg",
            text: "error.weak-text",
            caret: "error.normal",
            hover: "error.weak-bg-hover",
            pressed: "error.weak-bg-pressed",
            open: "error.weak-bg-pressed",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "palette. 상태값이 거절/에러일 때의 red 계열",
        },
    },
    sizes: {
        xsmall: {
            typography: "caption.sm.medium",
            minHeight: 24,
            padding: { vertical: "spacing.0", horizontal: "spacing.8" },
            radius: "radius.8",
            iconSize: 12,
            gap: "spacing.2",
            rationale: "밀집 필터 바. 높이 24 고정, 너비는 라벨 길이에 비례",
        },
        small: {
            typography: "caption.md.medium",
            minHeight: 32,
            padding: { vertical: "spacing.0", horizontal: "spacing.10" },
            radius: "radius.10",
            iconSize: 14,
            gap: "spacing.2",
            rationale: "테이블 행 내부 상태 칩. 이미지의 '요청됨/작업중' 케이스와 동일 높이",
        },
        medium: {
            typography: "sub-body.sm.medium",
            minHeight: 36,
            padding: { vertical: "spacing.0", horizontal: "spacing.12" },
            radius: "radius.12",
            iconSize: 16,
            gap: "spacing.4",
            rationale: "기본 사이즈. 목록 상단 필터 바의 표준값",
        },
        large: {
            typography: "body.sm.medium",
            minHeight: 40,
            padding: { vertical: "spacing.0", horizontal: "spacing.12" },
            radius: "radius.12",
            iconSize: 18,
            gap: "spacing.4",
            rationale: "여유 있는 필터. 주요 영역에서 시각적 무게가 필요할 때",
        },
    },
    states: {
        default: { description: "기본", cursor: "pointer" },
        hover: {
            description: "palette tone은 직접 background, neutral은 ::after 오버레이",
            transition: "background-color duration.fast easing.default",
        },
        open: {
            description: "aria-expanded=true. pressed 배경을 유지하고 caret을 180도 회전해 메뉴가 열려있음을 시각화",
            caret: "transform: rotate(180deg)",
        },
        disabled: {
            description: "::after + interaction.disabled 오버레이. opacity 사용 금지",
            cursor: "not-allowed",
        },
        focus: {
            description: "키보드 포커스",
            ring: { color: "primary.normal", width: "border.medium", offset: "spacing.2" },
        },
    },
    motion: {
        press: {
            scale: "scale.press-sm",
            duration: "duration.fast",
            easing: "easing.default",
            rationale: "press-down은 빠르고 직선적. 칩은 작은 요소이므로 press-sm(0.98)로 과하지 않게",
        },
        release: {
            duration: "duration.expressive",
            easing: "easing.spring",
            rationale: "복귀는 느리고 탄성적 (240ms + overshoot). 쫀득한 피드백",
        },
        caret: {
            duration: "duration.fast",
            easing: "easing.default",
            rationale: "open 상태 전환 시 caret 180도 회전. 80ms로 즉각적",
        },
        hover: {
            duration: "duration.fast",
            easing: "easing.default",
            rationale: "배경색 전환",
        },
    },
    anatomy: {
        container: {
            element: "button",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            rationale: "너비는 라벨 길이에 비례(min-width 없음). 높이만 사이즈별로 고정",
        },
        label: {
            element: "span",
            whiteSpace: "nowrap",
        },
        count: {
            element: "span (optional)",
            position: "label 바로 뒤, caret 앞",
            typography: "현재 font-size 그대로 상속 (tabular-nums)",
            color: "neutral → label.alternative / palette → currentColor opacity 0.72",
            rationale: "필터 라벨 옆에 매칭 건수를 작게 표시. 라벨과 색 대비를 살짝 낮춰 라벨이 여전히 주된 정보로 읽히게 한다",
        },
        caret: {
            element: "svg (chevron-down), optional",
            position: "trailing",
            rotate: "0deg (closed) → 180deg (open)",
            flexShrink: 0,
            rationale: "caret=true(기본)이면 드롭다운 트리거, caret=false이면 단순 토글·원클릭 필터. caret 여부에 따라 aria-haspopup/aria-expanded도 자동으로 on/off",
        },
        overlay: {
            element: "::after",
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            rationale: "neutral tone의 hover/pressed, 모든 tone의 disabled에 사용. palette tone의 hover/pressed는 직접 background 변경",
        },
    },
    accessibility: {
        role: "button (semantic HTML <button>)",
        keyboard: {
            Enter: "메뉴 열기",
            Space: "메뉴 열기",
        },
        aria: {
            haspopup: "aria-haspopup='menu'",
            expanded: "aria-expanded — open prop 반영",
            disabled: "aria-disabled — disabled prop 시",
        },
        focusVisible: "키보드 탐색 시에만 focus ring 표시",
    },
    constraints: [
        {
            rule: "caret=true면 반드시 Menu(드롭다운)와 연결한다",
            rationale: "caret(∨)은 '메뉴가 열린다'는 시각적 약속. caret을 켜둔 채 메뉴로 연결되지 않으면 사용자 기대를 깬다",
        },
        {
            rule: "caret=false는 클릭 한 번으로 즉시 토글되는 단일 필터에만 사용 (예: '미배정', '초기화')",
            rationale: "caret이 없으면 드롭다운 기대가 사라져 단일 토글 칩으로 읽힌다. 선택 가능한 옵션이 2개 이상이면 caret=true + Menu로 전환",
        },
        {
            rule: "disabled 상태는 ::after 오버레이로만 표현. opacity 금지",
            rationale: "opacity는 자식 요소까지 흐려져 포커스 링·아이콘 가독성을 해친다",
        },
        {
            rule: "palette tone(primary/warning/success/danger)은 '현재 값의 의미'를 반영할 때만 사용",
            rationale: "단순한 필터 칩에 palette tone을 남발하면 팔레트 의미가 희석된다. 기본은 neutral, 선택됐거나 상태값일 때만 palette로 승격",
        },
        {
            rule: "tone은 값의 의미 색상과 일치해야 한다",
            rationale: "예: '삭제됨'을 success로 표시하면 사용자가 문구와 색상 불일치로 혼란. 시스템 상태 토큰 매핑과 일치시킨다",
        },
        {
            rule: "너비는 라벨 길이에 비례(min-width 없음). 고정폭 필터 그리드 금지",
            rationale: "pill 칩의 가독성은 라벨에 딱 맞는 너비에서 나온다. 일괄 폭을 강제하면 짧은 라벨은 공허해지고 긴 라벨은 잘린다",
        },
    ],
    relationships: {
        Button: {
            summary: "Button은 '행동'을 유도, FilterButton은 '현재 선택값을 표시 + 드롭다운 열기'",
            decision: [
                "클릭이 즉시 행동을 실행 → Button",
                "클릭이 드롭다운을 열어 선택값을 바꿈 → FilterButton",
            ],
        },
        Menu: {
            summary: "FilterButton은 Menu의 trigger 역할로 쓰인다",
            rules: [
                "<Menu><Menu.Trigger><FilterButton .../></Menu.Trigger><Menu.Content>...</Menu.Content></Menu>",
                "Menu.Trigger가 aria-haspopup/aria-expanded/onClick을 주입하므로 FilterButton은 ref forwarding과 props passthrough만 책임",
            ],
        },
        SegmentedControl: {
            summary: "2~5개의 상시 노출 단일 선택은 SegmentedControl, 6개 이상이거나 목록 상단 필터는 FilterButton + Menu",
        },
    },
    usage: [
        {
            title: "목록 상단 필터",
            description: "신규/전체 작업자/전체 치과 등 여러 필터를 가로로 나열. 각 FilterButton은 Menu.Trigger로 감싼다",
        },
        {
            title: "테이블 행 내부 상태 변경",
            description: "'요청됨/작업중/발송됨' 같은 워크플로우 상태 칩. tone을 warning/primary/success로 매핑",
        },
        {
            title: "단순 토글 필터 (caret=false)",
            description: "'미배정', '초기화'처럼 드롭다운이 필요 없는 단일 필터. caret=false로 두고 onClick에서 직접 상태를 토글",
        },
    ],
    dosDonts: [
        { type: "do", description: "필터 기본은 tone='neutral', 값이 선택되면 tone을 palette로 승격" },
        { type: "do", description: "Menu와 결합해 aria-expanded/onClick을 자동 연결" },
        { type: "dont", description: "caret 없이 사용하지 않는다 — 드롭다운이 열린다는 약속을 깨뜨린다" },
        { type: "dont", description: "너비를 일괄 고정하지 않는다 — 라벨 길이에 비례해야 한다" },
        { type: "dont", description: "tone을 장식용으로 사용하지 않는다 — 의미 색상과 일치시킨다" },
    ],
};
function CaretDown() {
    return (_jsx("svg", { className: "dds-filter-btn__caret", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: _jsx("path", { d: "M4 6L8 10L12 6", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }));
}
export const FilterButton = forwardRef(function FilterButton({ tone = "neutral", size = "medium", open = false, caret = true, count, disabled = false, className = "", children, type = "button", ...rest }, ref) {
    const cls = [
        "dds-filter-btn",
        `dds-filter-btn--${tone}`,
        `dds-filter-btn--${size}`,
        open && "dds-filter-btn--open",
        !caret && "dds-filter-btn--no-caret",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    const countDisplay = count === undefined
        ? null
        : typeof count === "number"
            ? count.toLocaleString()
            : count;
    return (_jsxs("button", { ref: ref, type: type, className: cls, disabled: disabled, "aria-haspopup": caret ? "menu" : undefined, "aria-expanded": caret ? (open || undefined) : undefined, "aria-disabled": disabled || undefined, "data-open": open ? "true" : undefined, ...rest, children: [_jsx("span", { className: "dds-filter-btn__label", children: children }), countDisplay !== null && (_jsx("span", { className: "dds-filter-btn__count", children: countDisplay })), caret && (_jsx("span", { className: "dds-filter-btn__caret-wrap", children: _jsx(CaretDown, {}) }))] }));
});
