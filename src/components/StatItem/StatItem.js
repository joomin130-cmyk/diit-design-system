import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import "./StatItem.css";
// ── Spec ──────────────────────────────────────────────────────
export const meta = {
    name: "StatItem",
    description: "단일 KPI/지표를 표시하는 정적 컴포넌트. label(지표명) + value(값) + unit(단위) + badge(상태) + description(부연) 구조",
    intent: "대시보드에서 핵심 수치를 빠르게 인지할 수 있게 한다. 값의 크기와 위계를 타이포그래피로 전달하고, 카운팅 모션으로 값의 변화에 주의를 끈다",
    axes: {
        size: {
            description: "타이포그래피와 간격 조절. 사용 맥락에 따라 값의 시각적 무게를 결정한다",
            options: {
                lg: "대형. 대시보드 메인 지표. value가 heading.md 급으로 강조",
                md: "중형. 기본값. 카드 내 지표 그룹",
                sm: "소형. 밀집 UI. 테이블 상단 요약, 인라인 지표",
            },
        },
    },
    tokens: {
        label: {
            color: "label.neutral",
            rationale: "지표 이름은 값보다 약한 톤. 시선이 값에 먼저 가도록",
        },
        value: {
            color: "label.normal",
            rationale: "가장 강한 텍스트 색상. 핵심 수치에 시선을 집중",
        },
        unit: {
            color: "label.normal",
            rationale: "단위는 값과 동일한 색상. 값과 단위가 하나의 정보 단위로 읽히도록",
        },
        description: {
            color: "label.assistive",
            rationale: "부연 설명은 가장 약한 톤. 필요할 때만 읽힘",
        },
    },
    sizes: {
        lg: {
            label: { typo: "body.sm.regular" },
            value: { typo: "heading.md.bold" },
            unit: { typo: "body.md.regular" },
            description: { typo: "caption.md.regular" },
            gap: { label: "spacing.6", value: "spacing.4", description: "spacing.4" },
            rationale: "대시보드 메인 지표. heading.md(22px) bold로 값 강조",
        },
        md: {
            label: { typo: "caption.md.regular" },
            value: { typo: "heading.sm.bold" },
            unit: { typo: "body.sm.regular" },
            description: { typo: "caption.sm.regular" },
            gap: { label: "spacing.4", value: "spacing.4", description: "spacing.4" },
            rationale: "기본 사이즈. heading.sm(20px) bold",
        },
        sm: {
            label: { typo: "caption.sm.regular" },
            value: { typo: "body.md.bold" },
            unit: { typo: "caption.md.regular" },
            description: { typo: "caption.sm.regular" },
            gap: { label: "spacing.2", value: "spacing.2", description: "spacing.2" },
            rationale: "소형. body.md(17px) bold. 밀집 UI용",
        },
    },
    anatomy: {
        container: {
            element: "div.dds-stat",
            display: "flex, flex-direction: column",
            rationale: "label → value row → description 세로 배치",
        },
        label: {
            element: "div.dds-stat__label",
            rationale: "지표 이름. 한 줄 텍스트",
        },
        valueRow: {
            element: "div.dds-stat__value-row",
            display: "inline-flex, align-items: baseline, gap: spacing.0",
            rationale: "value + unit + badge를 baseline 정렬로 같은 줄에 배치",
        },
        value: {
            element: "span.dds-stat__value",
            rationale: "핵심 수치. 가장 큰 타이포그래피",
        },
        unit: {
            element: "span.dds-stat__unit",
            rationale: "단위 텍스트. value보다 작은 타이포그래피",
        },
        badge: {
            element: "span (slot)",
            rationale: "Badge 컴포넌트를 그대로 전달. StatItem이 Badge를 직접 렌더링하지 않음",
        },
        description: {
            element: "div.dds-stat__description",
            rationale: "하단 부연 텍스트",
        },
    },
    motion: {
        rolling: {
            duration: "1200ms (기본값, animateDuration prop으로 커스텀)",
            easing: "decelerate — cubic-bezier(0, 0, 0.2, 1). 처음 빠르게 올라가다가 끝에서 천천히 안착",
            stagger: "우측 자릿수부터 80ms 간격으로 시작. 오른쪽→왼쪽 캐스케이드",
            rationale: "각 자릿수가 0에서 목표까지 위→아래로 굴러 내려오는 오도미터 모션. 시선을 끌면서도 부드럽게 안착",
            reducedMotion: "prefers-reduced-motion: reduce 시 즉시 목표값 표시, transition 제거",
        },
    },
    accessibility: {
        role: "기본 div. 의미적으로 dl/dt/dd가 적절할 수 있으나, 사용처에서 결정",
        keyboard: "비인터랙티브. 포커스 불필요",
        reducedMotion: "prefers-reduced-motion 존중. 모션 비활성화 시 즉시 최종값 표시",
    },
    customProperties: {
        "--stat-label-size": {
            description: "label font-size 오버라이드",
            default: "size별 자동 (lg: body.sm, md: caption.md, sm: caption.sm)",
        },
        "--stat-label-height": {
            description: "label line-height 오버라이드",
            default: "size별 자동",
        },
        "--stat-label-weight": {
            description: "label font-weight 오버라이드",
            default: "regular",
        },
    },
    constraints: [
        {
            rule: "value는 반드시 제공. 빈 값이면 '-' 또는 '0'으로 표시",
            rationale: "빈 stat은 '데이터 없음'과 '로딩 중'을 구분할 수 없다",
        },
        {
            rule: "Card 안에서 가로 나열 시 flex: 1로 균등 분배. StatItem 자체는 width를 결정하지 않음",
            rationale: "너비는 컨테이너(Card)가 결정. StatItem은 콘텐츠에 집중",
        },
        {
            rule: "label 오버라이드 시 value보다 큰 타이포그래피를 사용하지 않는다",
            rationale: "label > value가 되면 시각적 위계가 역전되어 intent가 무너진다",
        },
    ],
    usage: [
        {
            title: "Card 내 stat 그룹",
            description: "Card noPadding 안에서 여러 StatItem을 flex로 나열. 사이에 border-left로 divider",
        },
        {
            title: "단독 사용",
            description: "대시보드 그리드 셀에 하나씩 배치",
        },
    ],
    dosDonts: [
        { type: "do", description: "값의 의미에 맞는 단위를 항상 제공한다 (건, %, 원 등)" },
        { type: "do", description: "Badge 컴포넌트를 badge prop으로 전달한다" },
        { type: "dont", description: "value에 단위를 포함하지 않는다. unit prop을 사용한다" },
        { type: "dont", description: "StatItem에 직접 padding을 추가하지 않는다. Card가 padding을 담당한다" },
    ],
};
/* ── Rolling digit (odometer) ── */
function RollingDigit({ target, duration, delay, }) {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mq.matches) {
            setCurrent(target);
            return;
        }
        const raf = requestAnimationFrame(() => setCurrent(target));
        return () => cancelAnimationFrame(raf);
    }, [target]);
    return (_jsxs("span", { className: "dds-stat__rolling-digit", children: [_jsx("span", { className: "dds-stat__rolling-spacer", "aria-hidden": "true", children: "0" }), _jsx("span", { className: "dds-stat__rolling-strip", style: {
                    transform: `translateY(${-current * 10}%)`,
                    transition: `transform ${duration}ms cubic-bezier(0, 0, 0.2, 1) ${delay}ms`,
                }, children: Array.from({ length: 10 }, (_, n) => (_jsx("span", { className: "dds-stat__rolling-num", children: n }, n))) })] }));
}
function AnimatedValue({ value, duration }) {
    const chars = value.split("");
    const digitCount = chars.filter((c) => !isNaN(parseInt(c))).length;
    let digitIndex = 0;
    return (_jsx(_Fragment, { children: chars.map((char, i) => {
            const digit = parseInt(char);
            if (isNaN(digit)) {
                return _jsx("span", { children: char }, `s-${i}`);
            }
            const idx = digitIndex++;
            // 우측 자릿수부터 시작하는 캐스케이드 딜레이
            const delay = (digitCount - 1 - idx) * 80;
            return _jsx(RollingDigit, { target: digit, duration: duration, delay: delay }, `d-${i}`);
        }) }));
}
export function StatItem({ label, value, unit, badge, badgePosition = "inline", description, size = "md", animate = false, animateDuration = 1200, className = "", ...rest }) {
    const canAnimate = animate && typeof value === "string" && /\d/.test(value);
    const displayValue = canAnimate
        ? _jsx(AnimatedValue, { value: value, duration: animateDuration })
        : value;
    const cls = [
        "dds-stat",
        `dds-stat--${size}`,
        badgePosition === "end" && "dds-stat--badge-end",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsxs("div", { className: cls, ...rest, children: [_jsx("div", { className: "dds-stat__label", children: label }), _jsxs("div", { className: "dds-stat__value-row", children: [_jsx("span", { className: "dds-stat__value", children: displayValue }), unit && _jsx("span", { className: "dds-stat__unit", children: unit }), badge && _jsx("span", { className: "dds-stat__badge", children: badge })] }), description && _jsx("div", { className: "dds-stat__description", children: description })] }));
}
