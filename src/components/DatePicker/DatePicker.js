import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useCallback, useMemo, } from "react";
import { useFloating, useClick, useDismiss, useRole, useInteractions, offset, flip, shift, autoUpdate, FloatingPortal, FloatingFocusManager, } from "@floating-ui/react";
import { Button } from "../Button/index.js";
import { usePanelTransition } from "../_shared/usePanelTransition.js";
import { useMediaQuery } from "../_shared/useMediaQuery.js";
import { cx } from "../_shared/cx.js";
import { addDays, addMonths, clamp, differenceInDays, formatYMD, getMonthMatrix, isAfter, isBefore, isSameDay, isSameMonth, KO_WEEKDAYS, koWeekdayShort, startOfDay, startOfMonth, } from "./calendar.js";
import "./DatePicker.css";
// ── Spec ──────────────────────────────────────────────────────
export const meta = {
    name: "DatePicker",
    description: "날짜 또는 기간을 선택하는 팝오버 기반 컴포넌트. 데스크탑에서는 dual-month popover, 모바일에서는 하단 바텀시트로 전환된다",
    intent: "기간 필터링·리포트 날짜 지정 등에서 명확한 날짜 값을 빠르고 실수 없이 선택하게 한다. 초안(draft)은 내부에서 관리하고 '선택완료'에서만 외부 값으로 확정해 실수 선택을 방지한다",
    axes: {
        mode: {
            description: "선택 방식",
            options: {
                single: "단일 날짜 선택. value는 Date | null",
                range: "시작~끝 날짜 범위 선택. value는 { start, end }. preset 영역 노출 가능",
            },
        },
    },
    tokens: {
        trigger: {
            background: "fill.normal",
            text: "label.normal",
            icon: "label.alternative",
            divider: "line.solid",
            hover: "interaction.hover (::after overlay)",
            pressed: "interaction.pressed (::after overlay)",
            open: "interaction.pressed (::after overlay)",
            disabled: "interaction.disabled (::after overlay)",
            rationale: "FilterButton neutral 패턴 재사용. pill 배경 + 분리자 | + 날짜 텍스트. open 상태는 pressed 오버레이 유지",
        },
        panel: {
            background: "rgba(255,255,255,0.8) + backdrop-filter: blur(30px)",
            border: "1px solid rgba(253,253,255,0.75)",
            shadow: "0 16px 60px rgba(0,27,55,0.1)",
            radius: "radius.20",
            rationale: "Menu surface 그대로 차용. 프로스트 글래스 효과로 레이어 구분",
        },
        presetPill: {
            default: "fill.normal + label.neutral",
            selected: "inverse-background + static-white",
            hover: "interaction.hover (::after, default only)",
            rationale: "선택된 preset은 inverse-background(#191F28)로 최대 대비. 기본은 fill.normal 중립 pill",
        },
        calendar: {
            "cell.default": "label.normal",
            "cell.outside": "label.disable",
            "cell.disabled": "label.disable",
            "cell.today": "primary.weak-bg + primary.weak-text (weak blue chip)",
            "cell.inRange": "primary.weak-bg (row bar)",
            "cell.endpoint": "primary.normal + static.white (solid blue circle)",
            "cell.hover": "interaction.hover (::after circle). endpoint/today/in-range cell은 제외",
            rationale: "선택(endpoint)·오늘·기간(in-range) 모두 primary 톤으로 통일. endpoint는 solid(primary.normal)로 가장 강한 시각적 신호, today와 in-range bar는 같은 primary.weak-bg로 '아직 확정되지 않은 강조'를 표현. 세 단계가 primary 팔레트 안에서 위계를 형성한다",
        },
        navButton: {
            background: "transparent",
            icon: "label.alternative",
            hover: "interaction.hover (::after)",
            rationale: "IconButton ghost 패턴을 단순 재현",
        },
        footer: {
            summary: "label.normal",
            summaryCount: "label.alternative",
            cta: "Button variant=fill color=primary",
            divider: "line.normal (top border)",
            rationale: "좌측 요약 + 우측 '선택완료' CTA. 이미지의 오렌지 CTA는 시스템 일관성을 위해 fill.primary로 대체",
        },
    },
    sizes: {
        small: {
            typography: "caption.md.medium",
            minHeight: 32,
            padding: { vertical: "spacing.0", horizontal: "spacing.10" },
            radius: "radius.10",
            iconSize: 14,
            rationale: "밀집 툴바용. FilterButton small과 동일 높이",
        },
        medium: {
            typography: "body.sm.medium",
            minHeight: 40,
            padding: { vertical: "spacing.0", horizontal: "spacing.12" },
            radius: "radius.12",
            iconSize: 16,
            rationale: "기본 사이즈. 목록 상단 필터 바 표준",
        },
        large: {
            typography: "body.md.medium",
            minHeight: 48,
            padding: { vertical: "spacing.0", horizontal: "spacing.16" },
            radius: "radius.14",
            iconSize: 18,
            rationale: "여유 있는 트리거. 주요 영역 리포트 날짜 등",
        },
    },
    responsive: {
        desktop: {
            breakpoint: ">= 768px",
            panel: "floating popover (useFloating, bottom-start)",
            months: 2,
            rationale: "양쪽 월을 동시에 보여 기간 선택의 시작/끝을 한눈에 비교",
        },
        mobile: {
            breakpoint: "< 768px",
            panel: "bottom sheet (fixed, slideUp, backdrop)",
            months: "vertical scroll (3 months rendered around viewMonth)",
            rationale: "작은 화면에서 dual-month는 잘린다. 바텀시트 + 세로 달력이 모바일 표준",
        },
    },
    motion: {
        open: {
            duration: "duration.slow",
            easing: "easing.decelerate",
            rationale: "Menu와 동일. scale(0.75→1) + opacity. 300ms 감속 커브로 부드러운 등장",
        },
        close: {
            duration: "duration.expressive",
            easing: "easing.default",
            rationale: "240ms + default 커브로 열림의 부드러운 역재생. scale 1→0.75로 bottom-left 원점으로 축소되어 '나온 곳으로 되돌아가는' 느낌. 경쾌한 80ms close보다 안정적",
        },
        triggerPress: {
            scale: "scale.press-sm",
            duration: "duration.fast",
            easing: "easing.default",
            rationale: "FilterButton과 동일 pill 피드백",
        },
        triggerRelease: {
            duration: "duration.expressive",
            easing: "easing.spring",
            rationale: "240ms + overshoot으로 쫀득한 복귀",
        },
        sheet: {
            duration: "duration.slow",
            easing: "easing.decelerate",
            rationale: "모바일 바텀시트 슬라이드업. translateY(100%→0) + backdrop fade",
        },
        cellHover: {
            duration: "duration.fast",
            easing: "easing.default",
            rationale: "cell overlay 전환은 80ms로 즉각 피드백",
        },
    },
    anatomy: {
        trigger: {
            element: "button",
            children: ["icon(calendar)", "label(기간)", "divider(|)", "valueText"],
            aria: "aria-haspopup='dialog', aria-expanded",
            rationale: "한 덩어리 pill — icon · label · | · value. FilterButton 확장형",
        },
        panel: {
            element: "div[role=dialog]",
            position: "Floating UI bottom-start / mobile fixed bottom",
            anatomy: ["presetRow", "calendarArea", "footer"],
        },
        presetRow: {
            element: "div",
            layout: "flex row, gap spacing.8, wrap",
            visibility: "mode === 'range' && presets.length > 0일 때만",
        },
        calendarArea: {
            desktop: "flex row, 2 months side-by-side, gap spacing.24",
            mobile: "flex column, 3 months stacked, gap spacing.24",
        },
        monthHeader: {
            element: "div",
            layout: "flex row, space-between",
            children: ["navPrev?", "monthLabel", "navNext?"],
            rationale: "데스크탑에서는 좌월에 prev, 우월에 next만 노출. 모바일은 각 월 헤더 nav 없이 스크롤",
        },
        weekdayRow: {
            element: "div",
            columns: 7,
            typography: "caption.md.regular",
            color: "label.alternative",
        },
        dateCell: {
            element: "button",
            size: "36×36 (desktop) / 40×40 (mobile)",
            states: [
                "default",
                "outside",
                "disabled",
                "today",
                "in-range",
                "start",
                "end",
                "hover",
            ],
        },
        footer: {
            element: "div",
            layout: "flex row space-between, top border line.normal, padding spacing.16 spacing.24",
            children: ["summary(label + count)", "Button(선택완료)"],
        },
        backdrop: {
            element: "div (mobile only)",
            color: "rgba(0,0,0,0.4)",
            onClick: "close",
        },
    },
    accessibility: {
        role: "Trigger: button[aria-haspopup=dialog]; Panel: role=dialog",
        keyboard: {
            "Enter/Space (trigger)": "패널 열기",
            "Arrow Left/Right": "이전/다음 날",
            "Arrow Up/Down": "이전/다음 주",
            PageUp: "이전 달",
            PageDown: "다음 달",
            "Home/End": "주 시작/끝",
            Enter: "포커스된 셀 선택",
            Escape: "닫기 (draft 폐기)",
        },
        aria: {
            expanded: "Trigger aria-expanded — open 상태 반영",
            modal: "모바일 panel은 aria-modal='true'",
            disabled: "Trigger aria-disabled — disabled prop 시",
            selected: "셀은 aria-selected (start/end/in-range 시)",
            current: "오늘 셀은 aria-current='date'",
        },
        focusVisible: "셀·preset·nav 버튼 모두 키보드 탐색 시 focus ring",
    },
    constraints: [
        {
            rule: "draft → 확정은 '선택완료' 클릭에서만",
            rationale: "달력 선택 중 실수로 외부 value가 바뀌면 데이터 패칭·쿼리 트리거가 남발된다. 확정 지점을 분리해 실수 선택 방지",
        },
        {
            rule: "range 모드에서 end < start면 자동 swap",
            rationale: "사용자가 역순으로 찍어도 '기간'의 의미를 보존",
        },
        {
            rule: "min/max 범위 밖 셀은 pointer-events none + aria-disabled",
            rationale: "disabled 셀을 클릭 가능하게 두면 '왜 안 먹는지' 혼란. 물리적으로 선택 불가",
        },
        {
            rule: "mobile(<768px)은 반드시 바텀시트 패널로 전환",
            rationale: "작은 화면에서 dual-month popover는 잘리고 스크롤이 어색",
        },
        {
            rule: "preset은 range 모드 전용",
            rationale: "'최근 N일'은 기간에만 성립. 단일 날짜에 preset은 의미가 없다",
        },
        {
            rule: "선택완료 CTA는 fill.primary 고정 — 임의 색상 금지",
            rationale: "화면당 fill.primary는 1개 원칙. 팔레트 의미 일관성 유지",
        },
        {
            rule: "panel surface는 backdrop-filter blur(30px) 포함",
            rationale: "Menu와 동일. 반투명 배경 위에서 가독성을 위해 블러가 필수",
        },
        {
            rule: "outside-month 셀은 selection/range/today 스타일을 받지 않는다 (숫자만 회색 표시)",
            rationale: "dual-month 그리드는 6×7 직사각형 유지를 위해 앞뒤 월 날짜를 outside 셀로 채운다. 같은 날짜(예: 5/8)가 양쪽 월에 동시에 강조되면 '같은 날이 두 번 선택된 것처럼' 보여 혼란을 준다. outside 셀은 시각적 연속성(회색 숫자)만 유지하고 강조는 원래 월에만",
        },
    ],
    relationships: {
        FilterButton: {
            summary: "Trigger는 FilterButton neutral pill 패턴을 확장한 형태. 분리자(|)와 날짜 텍스트가 추가됨",
            rules: [
                "FilterButton을 임포트하지 않고 동일 톤을 로컬 CSS로 재현 — 트리거에 자체 anatomy(icon+label+|+text)가 있어 props 전달 API가 맞지 않음",
            ],
        },
        Menu: {
            summary: "Desktop panel은 Menu의 surface(frost glass) + open/close motion을 공유",
            rules: [
                "Floating UI 설정(offset/flip/shift/autoUpdate)을 Menu와 동일하게 사용",
            ],
        },
        Button: {
            summary: "footer '선택완료' CTA는 Button(fill.primary)을 그대로 import",
        },
    },
    usage: [
        {
            title: "리포트 기간 필터",
            description: "리스트·대시보드 상단. range 모드 + 기본 preset(7/14/30/90일). 확정 후 쿼리 트리거",
        },
        {
            title: "단일 날짜 입력",
            description: "생일·예약일 등 단일 선택. mode='single', preset 미노출",
        },
        {
            title: "제한된 기간",
            description: "min/max로 유효 범위 제한. 예: 오늘 이후 불가, 최근 6개월만 허용",
        },
    ],
    dosDonts: [
        {
            type: "do",
            description: "확정 전 draft는 내부에서 관리하고 '선택완료'에서만 onChange를 발화",
        },
        {
            type: "do",
            description: "mobile breakpoint에서 자동으로 바텀시트로 전환",
        },
        {
            type: "dont",
            description: "preset을 single 모드에 노출하지 않는다 — 개념이 성립하지 않음",
        },
        {
            type: "dont",
            description: "trigger 너비를 고정하지 않는다 — 날짜 텍스트 길이에 비례",
        },
    ],
};
const DEFAULT_PRESETS = [
    { label: "최근 7일", days: 7 },
    { label: "최근 14일", days: 14 },
    { label: "최근 30일", days: 30 },
    { label: "최근 90일", days: 90 },
];
/* ================================================================
 *  Normalizers
 * ================================================================ */
function toRange(value, mode) {
    if (!value)
        return { start: null, end: null };
    if (value instanceof Date)
        return { start: value, end: mode === "single" ? null : null };
    return value;
}
function sortRange(a, b) {
    return isBefore(b, a) ? [b, a] : [a, b];
}
/* ================================================================
 *  Icons
 * ================================================================ */
const CalendarIcon = () => (_jsxs("svg", { viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true", className: "dds-dp__trigger-icon", children: [_jsx("rect", { x: "3", y: "4.5", width: "14", height: "13", rx: "2.5", stroke: "currentColor", strokeWidth: "1.5" }), _jsx("path", { d: "M7 2.5V5.5M13 2.5V5.5M3.5 8.5H16.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })] }));
const ChevronLeft = () => (_jsx("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: _jsx("path", { d: "M10 4L6 8L10 12", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }));
const ChevronRight = () => (_jsx("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: _jsx("path", { d: "M6 4L10 8L6 12", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }));
/* ================================================================
 *  Trigger label computation
 * ================================================================ */
function formatTriggerValue(mode, value, placeholder) {
    const range = toRange(value, mode);
    if (mode === "single") {
        if (!range.start)
            return { label: placeholder, empty: true, durationText: null };
        return {
            label: formatYMD(range.start),
            empty: false,
            durationText: koWeekdayShort(range.start),
        };
    }
    // range
    if (!range.start || !range.end) {
        return { label: placeholder, empty: true, durationText: null };
    }
    const [s, e] = sortRange(range.start, range.end);
    const days = differenceInDays(e, s) + 1;
    return {
        label: `${formatYMD(s)} ~ ${formatYMD(e)}`,
        empty: false,
        durationText: `${days}일`,
    };
}
/* ================================================================
 *  DatePicker
 * ================================================================ */
export function DatePicker({ mode = "range", value: controlledValue, defaultValue, onChange, presets, min, max, size = "medium", placeholder = "날짜 선택", disabled = false, className = "", showDurationLabel = true, months = 2, resetLabel = "초기화", }) {
    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null);
    const value = isControlled ? controlledValue : uncontrolledValue;
    const effectivePresets = mode === "range" ? (presets ?? DEFAULT_PRESETS) : [];
    const [open, setOpen] = useState(false);
    const isMobile = useMediaQuery("(max-width: 767px)");
    // draft state — 확정 전 임시 선택
    const initialDraft = toRange(value, mode);
    const [draft, setDraft] = useState(initialDraft);
    const [selectingEnd, setSelectingEnd] = useState(!!initialDraft.start && !initialDraft.end);
    const [hoverDate, setHoverDate] = useState(null);
    // viewMonth: 데스크탑에서 '왼쪽' 월의 1일. 모바일에서 '중앙' 월.
    const [viewMonth, setViewMonth] = useState(() => {
        const seed = initialDraft.end || initialDraft.start || new Date();
        return startOfMonth(mode === "range" && initialDraft.end ? addMonths(seed, -1) : seed);
    });
    // open될 때 draft/view 재동기화
    useEffect(() => {
        if (open) {
            const fresh = toRange(value, mode);
            setDraft(fresh);
            setSelectingEnd(!!fresh.start && !fresh.end);
            setHoverDate(null);
            const seed = fresh.end || fresh.start || new Date();
            setViewMonth(startOfMonth(mode === "range" && fresh.end ? addMonths(seed, -1) : seed));
        }
    }, [open, mode]); // eslint-disable-line react-hooks/exhaustive-deps
    /* ── Floating UI ── */
    const floating = useFloating({
        open,
        onOpenChange: (next) => {
            if (disabled)
                return;
            setOpen(next);
        },
        placement: "bottom-start",
        middleware: [offset(8), flip(), shift({ padding: 8 })],
        whileElementsMounted: autoUpdate,
    });
    const click = useClick(floating.context, { enabled: !disabled });
    const dismiss = useDismiss(floating.context);
    const role = useRole(floating.context, { role: "dialog" });
    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        role,
    ]);
    /* ── Open/close animation: 공용 훅 사용.
       Floating UI의 isPositioned가 true가 된 뒤에만 --open 클래스를 플립해서
       첫 open도 두 번째 open과 동일하게 자연스럽게 열린다 (translate 간섭 방지) */
    const { visible, open: mounted, closing } = usePanelTransition({
        open,
        isPositioned: floating.isPositioned,
    });
    /* ── body scroll lock on mobile sheet ── */
    useEffect(() => {
        if (!visible || !isMobile)
            return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, [visible, isMobile]);
    /* ── Cell click handler ── */
    const handleCellClick = useCallback((date) => {
        if (min && isBefore(date, min))
            return;
        if (max && isAfter(date, max))
            return;
        if (mode === "single") {
            setDraft({ start: date, end: null });
            setSelectingEnd(false);
            return;
        }
        // range
        if (!selectingEnd || !draft.start) {
            setDraft({ start: date, end: null });
            setSelectingEnd(true);
            setHoverDate(null);
            return;
        }
        // second click — finalize
        const [s, e] = sortRange(draft.start, date);
        setDraft({ start: s, end: e });
        setSelectingEnd(false);
        setHoverDate(null);
    }, [mode, selectingEnd, draft.start, min, max]);
    const handleCellHover = useCallback((date) => {
        if (mode !== "range" || !selectingEnd || !draft.start)
            return;
        setHoverDate(date);
    }, [mode, selectingEnd, draft.start]);
    /* ── Preset click ── */
    const handlePreset = useCallback((preset) => {
        const end = max ? clamp(new Date(), undefined, max) : new Date();
        const start = addDays(end, -(preset.days - 1));
        const clampedStart = min ? clamp(start, min) : start;
        setDraft({ start: startOfDay(clampedStart), end: startOfDay(end) });
        setSelectingEnd(false);
        setHoverDate(null);
        setViewMonth(startOfMonth(addMonths(end, -1)));
    }, [min, max]);
    /* ── Nav ── */
    const navPrev = () => setViewMonth((m) => addMonths(m, -1));
    const navNext = () => setViewMonth((m) => addMonths(m, 1));
    /* ── Reset (clear draft) ── */
    const handleReset = useCallback(() => {
        setDraft({ start: null, end: null });
        setSelectingEnd(false);
        setHoverDate(null);
    }, []);
    /* ── Confirm ── */
    const confirm = () => {
        if (mode === "single") {
            const next = draft.start ?? null;
            if (!isControlled)
                setUncontrolledValue(next);
            onChange?.(next);
        }
        else {
            const next = { start: draft.start, end: draft.end ?? draft.start };
            if (!isControlled)
                setUncontrolledValue(next);
            onChange?.(next);
        }
        setOpen(false);
    };
    const canConfirm = mode === "single"
        ? !!draft.start
        : !!draft.start && !!draft.end;
    /* ── Derived: preset active check ── */
    const activePresetIndex = useMemo(() => {
        if (mode !== "range" || !draft.start || !draft.end)
            return -1;
        const today = startOfDay(new Date());
        if (!isSameDay(draft.end, today))
            return -1;
        const days = differenceInDays(draft.end, draft.start) + 1;
        return effectivePresets.findIndex((p) => p.days === days);
    }, [mode, draft.start, draft.end, effectivePresets]);
    /* ── Derived: trigger label ── */
    const trig = formatTriggerValue(mode, value, placeholder);
    /* ── Range check (draft or preview) ── */
    const previewRange = useMemo(() => {
        if (mode !== "range")
            return draft;
        if (selectingEnd && draft.start && hoverDate) {
            const [s, e] = sortRange(draft.start, hoverDate);
            return { start: s, end: e };
        }
        return draft;
    }, [mode, draft, selectingEnd, hoverDate]);
    /* ── Render ── */
    const triggerCls = cx("dds-dp", `dds-dp--${size}`, open && "dds-dp--open", trig.empty && "dds-dp--empty", !showDurationLabel && "dds-dp--no-duration", className);
    const panelCls = cx("dds-dp__panel", isMobile && "dds-dp__panel--sheet", !isMobile && months === 1 && "dds-dp__panel--single", mounted && !closing && "dds-dp__panel--open", closing && "dds-dp__panel--closing");
    const monthsToRender = isMobile
        ? [addMonths(viewMonth, -1), viewMonth, addMonths(viewMonth, 1)]
        : months === 1
            ? [viewMonth]
            : [viewMonth, addMonths(viewMonth, 1)];
    const summary = (() => {
        if (mode === "single") {
            return draft.start ? formatYMD(draft.start) : "날짜를 선택하세요";
        }
        if (!draft.start)
            return "기간을 선택하세요";
        if (!draft.end)
            return `${formatYMD(draft.start)} ~`;
        const [s, e] = sortRange(draft.start, draft.end);
        const days = differenceInDays(e, s) + 1;
        return (_jsxs(_Fragment, { children: [formatYMD(s), " ~ ", formatYMD(e), " ", _jsxs("span", { className: "dds-dp__summary-count", children: ["(", days, "\uC77C)"] })] }));
    })();
    return (_jsxs(_Fragment, { children: [_jsxs("button", { ref: floating.refs.setReference, type: "button", className: triggerCls, disabled: disabled, "aria-haspopup": "dialog", "aria-expanded": open || undefined, "aria-disabled": disabled || undefined, "data-open": open ? "true" : undefined, ...getReferenceProps(), children: [_jsx("span", { className: "dds-dp__trigger-icon-wrap", children: _jsx(CalendarIcon, {}) }), showDurationLabel && trig.durationText && (_jsxs(_Fragment, { children: [_jsx("span", { className: "dds-dp__trigger-duration", children: trig.durationText }), _jsx("span", { className: "dds-dp__trigger-divider", "aria-hidden": "true" })] })), _jsx("span", { className: "dds-dp__trigger-value", children: trig.label })] }), visible && (_jsxs(FloatingPortal, { children: [isMobile && (_jsx("div", { className: cx("dds-dp__backdrop", mounted && !closing && "dds-dp__backdrop--open"), onClick: () => setOpen(false), "aria-hidden": "true" })), _jsx(FloatingFocusManager, { context: floating.context, modal: isMobile, initialFocus: -1, children: _jsxs("div", { ref: floating.refs.setFloating, className: panelCls, style: isMobile
                                ? undefined
                                : (() => {
                                    // scale을 transform에 직접 조립 — 'scale' 개별 CSS 속성을
                                    // 쓰면 CSS 명세상 scale이 translate 바깥에서 곱해져 translate 값
                                    // 자체가 스케일되면서 top-left가 (X, Y) → (X*S, Y*S)로 이동.
                                    // transform: translate(X,Y) scale(S)로 쓰면 오른쪽부터 적용돼서
                                    // 로컬 (0,0)이 항상 (X, Y)로 유지 → top-left 고정.
                                    const scaleVal = closing ? 0.75 : mounted ? 1 : 0.75;
                                    const baseTransform = floating.floatingStyles.transform || "";
                                    return {
                                        ...floating.floatingStyles,
                                        transform: `${baseTransform} scale(${scaleVal})`,
                                        transformOrigin: "top left",
                                    };
                                })(), "aria-modal": isMobile || undefined, ...getFloatingProps(), children: [isMobile && _jsx("div", { className: "dds-dp__sheet-handle", "aria-hidden": "true" }), effectivePresets.length > 0 && (_jsx("div", { className: "dds-dp__preset-row", role: "group", "aria-label": "\uAE30\uAC04 \uD504\uB9AC\uC14B", children: effectivePresets.map((p, i) => (_jsx("button", { type: "button", className: cx("dds-dp__preset", activePresetIndex === i && "dds-dp__preset--selected"), onClick: () => handlePreset(p), "aria-pressed": activePresetIndex === i, children: p.label }, p.label))) })), _jsx("div", { className: isMobile ? "dds-dp__months dds-dp__months--stack" : "dds-dp__months", children: monthsToRender.map((m, idx) => {
                                        // mobile: 세로 스크롤 → nav 없음. desktop: 양 끝 월에만 nav
                                        const showPrev = !isMobile && idx === 0;
                                        const showNext = !isMobile && idx === monthsToRender.length - 1;
                                        return (_jsx(CalendarMonth, { month: m, min: min, max: max, previewRange: previewRange, mode: mode, onCellClick: handleCellClick, onCellHover: handleCellHover, showPrev: showPrev, showNext: showNext, onPrev: navPrev, onNext: navNext }, `${m.getFullYear()}-${m.getMonth()}`));
                                    }) }), _jsxs("div", { className: "dds-dp__footer", children: [_jsx("div", { className: "dds-dp__summary", children: summary }), _jsxs("div", { className: "dds-dp__footer-actions", children: [resetLabel !== false && (_jsx(Button, { variant: "weak-neutral", size: "medium", onClick: handleReset, disabled: !draft.start && !draft.end, children: resetLabel })), _jsx(Button, { variant: "fill", color: "primary", size: "medium", disabled: !canConfirm, onClick: confirm, display: isMobile ? "full" : "inline", children: "\uC120\uD0DD\uC644\uB8CC" })] })] })] }) })] }))] }));
}
function CalendarMonth({ month, min, max, previewRange, mode, onCellClick, onCellHover, showPrev, showNext, onPrev, onNext, }) {
    const matrix = getMonthMatrix(month.getFullYear(), month.getMonth());
    const today = startOfDay(new Date());
    return (_jsxs("div", { className: "dds-dp__month", children: [_jsxs("div", { className: "dds-dp__month-header", children: [showPrev ? (_jsx("button", { type: "button", className: "dds-dp__nav", onClick: onPrev, "aria-label": "\uC774\uC804 \uB2EC", children: _jsx(ChevronLeft, {}) })) : (_jsx("span", { className: "dds-dp__nav-spacer", "aria-hidden": "true" })), _jsxs("div", { className: "dds-dp__month-label", children: [month.getFullYear(), "\uB144 ", String(month.getMonth() + 1).padStart(2, "0"), "\uC6D4"] }), showNext ? (_jsx("button", { type: "button", className: "dds-dp__nav", onClick: onNext, "aria-label": "\uB2E4\uC74C \uB2EC", children: _jsx(ChevronRight, {}) })) : (_jsx("span", { className: "dds-dp__nav-spacer", "aria-hidden": "true" }))] }), _jsx("div", { className: "dds-dp__weekdays", "aria-hidden": "true", children: KO_WEEKDAYS.map((d) => (_jsx("div", { className: "dds-dp__weekday", children: d }, d))) }), _jsx("div", { className: "dds-dp__grid", children: matrix.map((week, wi) => (_jsx("div", { className: "dds-dp__week", children: week.map((date) => {
                        const outside = !isSameMonth(date, month);
                        const disabled = (min && isBefore(date, min)) || (max && isAfter(date, max));
                        const isToday = !outside && isSameDay(date, today);
                        // ⚠ outside-month 셀은 selection/range 스타일 플래그를 받지 않는다.
                        // dual-month 그리드에서 동일 날짜가 양쪽 월에 그려지며 강조가
                        // 중복되는 UX 혼란을 방지 (e.g. 5/8 endpoint가 4월 그리드에도 나타남)
                        const inRange = !outside &&
                            mode === "range" &&
                            previewRange.start &&
                            previewRange.end &&
                            !isBefore(date, previewRange.start) &&
                            !isAfter(date, previewRange.end);
                        const isStart = !outside &&
                            previewRange.start &&
                            isSameDay(date, previewRange.start);
                        const isEnd = !outside &&
                            previewRange.end &&
                            isSameDay(date, previewRange.end);
                        const isEndpoint = isStart || isEnd;
                        const isSingleSelected = !outside &&
                            mode === "single" &&
                            previewRange.start &&
                            isSameDay(date, previewRange.start);
                        const cls = cx("dds-dp__cell", outside && "dds-dp__cell--outside", disabled && "dds-dp__cell--disabled", isToday && "dds-dp__cell--today", inRange && "dds-dp__cell--in-range", isStart && "dds-dp__cell--start", isEnd && "dds-dp__cell--end", isEndpoint && "dds-dp__cell--endpoint", isSingleSelected && "dds-dp__cell--endpoint", previewRange.start &&
                            previewRange.end &&
                            isSameDay(previewRange.start, previewRange.end) &&
                            isStart &&
                            "dds-dp__cell--single");
                        return (_jsx("button", { type: "button", className: cls, disabled: disabled || undefined, "aria-disabled": disabled || undefined, "aria-selected": !!isEndpoint || !!isSingleSelected || undefined, "aria-current": isToday ? "date" : undefined, tabIndex: outside || disabled ? -1 : 0, onClick: () => onCellClick(date), onMouseEnter: () => onCellHover(date), children: _jsx("span", { className: "dds-dp__cell-text", children: date.getDate() }) }, date.toISOString()));
                    }) }, wi))) })] }));
}
