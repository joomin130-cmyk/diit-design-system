import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createElement } from "react";
import "./SectionHeader.css";
// ── Spec ──────────────────────────────────────────────────────
export const meta = {
    name: "SectionHeader",
    description: "콘텐츠 영역의 시작을 알리는 제목 컴포넌트. title + description + trailing(액션 슬롯) 구조. 카드 내부 또는 페이지 섹션 상단에 사용",
    intent: "한 영역의 경계를 명확히 알리고, 영역의 목적과 관련된 행동(전체보기, 필터 등)을 같은 시선 높이에 배치한다",
    axes: {
        tier: {
            description: "타이포그래피 계층. 이 헤더가 어떤 위계를 표현하는지 결정한다",
            options: {
                heading: "heading 계층. 영역의 '제목' 역할. 페이지 섹션, 카드보다 상위 레벨 경계. 기본값",
                label: "body/label 계층. 카드의 '이름표' 역할. Card 내부 헤더로 사용될 때 이 tier를 쓴다",
            },
        },
        size: {
            description: "tier 안에서의 상대 크기. 동일한 size도 tier에 따라 실제 타이포그래피가 달라진다",
            options: {
                lg: "tier별 대형",
                md: "tier별 기본",
                sm: "tier별 소형",
            },
        },
    },
    tokens: {
        title: {
            color: "label.normal",
            weight: "semibold",
            rationale: "영역 제목. label.normal로 본문 텍스트와 동급의 색상 무게를 유지하면서 semibold로 위계를 만든다",
        },
        description: {
            color: "label.neutral",
            weight: "regular",
            rationale: "부연 설명. title보다 약한 톤으로 위계 유지",
        },
        trailing: {
            rationale: "액션 슬롯. Button / IconButton / Link / SegmentedControl 등을 외부에서 전달. SectionHeader가 직접 렌더링하지 않음",
            acceptedComponents: [
                "Button (variant='weak-neutral' | 'weak' 권장)",
                "IconButton (variant='weak-neutral' 권장)",
                "SegmentedControl (size='small' 권장 — large는 heading.lg 사이즈와만 어울림)",
                "일반 링크 (`<a>`)",
            ],
        },
    },
    sizes: {
        "heading.lg": {
            title: { typo: "heading.md.semibold" },
            description: { typo: "body.sm.regular" },
            gap: { titleRow: "spacing.12", content: "spacing.2" },
            minHeight: 32,
            rationale: "페이지 상단. heading.md(22px). title 라인 하이트가 넉넉하므로 description과의 추가 gap은 2px로 최소화",
        },
        "heading.md": {
            title: { typo: "heading.sm.semibold" },
            description: { typo: "body.sm.regular" },
            gap: { titleRow: "spacing.12", content: "spacing.2" },
            minHeight: 28,
            rationale: "heading tier 기본. Wanted Montage 레퍼런스 기준(heading.sm 20px). 독립 사용 시 기본값",
        },
        "heading.sm": {
            title: { typo: "body.md.semibold" },
            description: { typo: "caption.md.regular" },
            gap: { titleRow: "spacing.8", content: "spacing.0" },
            minHeight: 24,
            rationale: "heading tier 소형. 카드 내부 하위 섹션",
        },
        "label.lg": {
            title: { typo: "sub-body.lg.semibold" },
            description: { typo: "caption.md.regular" },
            gap: { titleRow: "spacing.8", content: "spacing.2" },
            minHeight: 26,
            rationale: "label tier 대형. Card의 대형 타이틀(18px). Card.titleSize=lg에 대응",
        },
        "label.md": {
            title: { typo: "body.sm.semibold" },
            description: { typo: "caption.md.regular" },
            gap: { titleRow: "spacing.8", content: "spacing.2" },
            minHeight: 22,
            rationale: "label tier 기본. Card 기본 타이틀(15px). Card.titleSize=md에 대응",
        },
        "label.sm": {
            title: { typo: "caption.md.semibold" },
            description: { typo: "sub-caption.md.regular" },
            gap: { titleRow: "spacing.6", content: "spacing.0" },
            minHeight: 18,
            rationale: "label tier 소형. 밀집 카드 타이틀(13px). Card.titleSize=sm에 대응",
        },
    },
    anatomy: {
        container: {
            element: "header.dds-section-header",
            display: "flex, flex-direction: column",
            rationale: "titleRow 위에, description 아래. trailing은 titleRow 오른쪽 끝",
        },
        titleRow: {
            element: "div.dds-section-header__row",
            display: "flex, align-items: center, justify-content: space-between, gap: titleRow",
            rationale: "title과 trailing을 같은 시선 높이에 배치",
        },
        title: {
            element: "h2~h6 (as prop으로 조절, default h3)",
            rationale: "시멘틱 heading. 페이지 구조의 일부로 스크린 리더가 navigate 가능",
        },
        trailing: {
            element: "div.dds-section-header__trailing (slot)",
            rationale: "Button/IconButton/Link 등 액션 컴포넌트를 외부에서 전달",
        },
        description: {
            element: "p.dds-section-header__description",
            rationale: "title 아래 부연 설명. optional",
        },
    },
    accessibility: {
        role: "header (기본 <header> element) + 내부에 heading 요소",
        headingLevel: "as prop으로 h2~h6 선택. default h3 (대부분의 섹션은 페이지 h1 아래에 위치)",
        keyboard: "비인터랙티브. trailing slot 안의 컴포넌트가 자체적으로 포커스 가능",
        aria: {
            labelledby: "섹션 전체를 감싸는 <section>에서 aria-labelledby로 title id를 참조하면 스크린 리더 탐색성 향상",
        },
    },
    constraints: [
        {
            rule: "title은 필수. 없으면 SectionHeader를 사용하지 않는다",
            rationale: "SectionHeader의 유일한 존재 이유는 영역 제목이다. 제목 없이 description/trailing만 있으면 다른 레이아웃이 적합",
        },
        {
            rule: "padding을 직접 지정하지 않는다. Card나 상위 컨테이너가 결정",
            rationale: "StatItem과 동일한 원칙. 내부 간격은 컨테이너 책임",
        },
        {
            rule: "trailing slot에는 단일 행동(1개)을 권장. 여러 개가 필요하면 Menu로 접는다",
            rationale: "헤더 우측이 복잡해지면 title의 인지가 흐려진다",
        },
        {
            rule: "heading level을 시멘틱하게 선택한다. 페이지 h1 → SectionHeader h2 → 카드 내 서브섹션 h3",
            rationale: "스크린 리더 사용자는 heading 구조로 페이지를 탐색한다",
        },
        {
            rule: "Card 내부에서 SectionHeader를 사용할 때는 Card의 title/description/action props를 동시에 사용하지 않는다",
            rationale: "Card.title과 SectionHeader가 같은 카드 안에 있으면 제목이 중복된다. 둘 중 하나만 선택",
        },
        {
            rule: "Card.title로 해결되는 케이스에 SectionHeader를 덮어쓰지 않는다",
            rationale: "Card.title은 body급 텍스트로 '카드의 라벨' 역할. SectionHeader는 heading급으로 '영역의 제목' 역할. 위계가 다르므로 맥락에 맞게 선택",
        },
    ],
    relationships: {
        "vs Card.title": {
            summary: "Card.title은 '카드의 이름표', SectionHeader는 '영역의 제목'. 위계가 다르다",
            rules: [
                "Card가 하나의 주제를 담는 단일 블록이면 → Card.title/description/action 사용",
                "Card가 여러 섹션(본문 + 부가 목록)을 가진 복합 블록이면 → 내부에 SectionHeader 삽입",
                "여러 Card를 묶는 상위 페이지 섹션의 제목이면 → Card 바깥에 SectionHeader(size=lg) 배치",
            ],
            decision: [
                "카드 안에 제목이 1개뿐이고 heading급 존재감이 필요 없다 → Card.title (body.sm.semibold ~ sub-body.lg.semibold)",
                "카드 안에 제목이 1개지만 heading 위계로 읽혀야 한다 (예: 대시보드 메인 카드) → Card noPadding + SectionHeader",
                "카드 내부에 2개 이상의 하위 섹션이 있다 → 각 하위 섹션에 SectionHeader(size=sm)",
                "여러 Card를 묶는 그룹 레이블 → Card 바깥 SectionHeader(size=lg)",
            ],
        },
    },
    usage: [
        {
            title: "페이지 섹션 제목 (권장 1순위)",
            description: "대시보드에서 여러 Card를 묶는 그룹의 제목. Card 바깥에 size=lg로 배치. 예: <SectionHeader size='lg' title='오늘의 지표' /> 아래에 Card 3개",
        },
        {
            title: "Card 내부 헤더 대체",
            description: "Card가 복합 블록이어서 heading급 제목이 필요할 때. Card noPadding + 상단 SectionHeader(size=md) + 본문. 이때 Card의 title/description/action props는 사용하지 않는다",
        },
        {
            title: "Card 내부 하위 섹션 구분",
            description: "한 Card 안에서 여러 하위 그룹을 나눌 때 각 그룹 위에 size=sm. 이 경우 Card.title은 상위 제목으로 유지해도 위계가 자연스럽다",
        },
        {
            title: "뷰 전환 (trailing에 SegmentedControl)",
            description: "섹션의 데이터 범위/뷰 모드를 바꿀 때 trailing에 SegmentedControl(size='small')을 배치. 예: '매출 추이' 섹션 + 일간/주간/월간 전환",
        },
    ],
    dosDonts: [
        { type: "do", description: "카드 여러 개를 묶는 페이지 섹션의 제목은 Card 바깥에 SectionHeader(size=lg)로 배치" },
        { type: "do", description: "Card 안에서 SectionHeader를 쓰면 Card.title/description/action은 비워둔다" },
        { type: "do", description: "trailing slot에는 weak-neutral 또는 label-only 성격의 가벼운 행동을 배치" },
        { type: "do", description: "description은 title을 보완하는 한 문장으로 간결하게" },
        { type: "dont", description: "Card.title로 충분한 카드 라벨에 SectionHeader를 덮어쓰지 않는다 (과잉 위계)" },
        { type: "dont", description: "Card.title과 SectionHeader를 같은 Card 내부에서 동시에 사용하지 않는다 (제목 중복)" },
        { type: "dont", description: "fill.primary 버튼을 trailing에 배치하지 않는다 (위계 역전)" },
        { type: "dont", description: "description을 2줄 이상의 긴 문단으로 사용하지 않는다" },
    ],
};
export function SectionHeader({ title, description, trailing, tier = "heading", size = "md", as = "h3", className = "", ...rest }) {
    const cls = [
        "dds-section-header",
        `dds-section-header--${tier}`,
        `dds-section-header--${size}`,
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsxs("header", { className: cls, ...rest, children: [_jsxs("div", { className: "dds-section-header__row", children: [createElement(as, { className: "dds-section-header__title" }, title), trailing && _jsx("div", { className: "dds-section-header__trailing", children: trailing })] }), description && (_jsx("p", { className: "dds-section-header__description", children: description }))] }));
}
