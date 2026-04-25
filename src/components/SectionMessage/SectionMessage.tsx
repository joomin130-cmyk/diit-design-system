import { useState, type ReactNode, type HTMLAttributes, type AnimationEvent } from "react";
import type { ComponentMeta } from "../meta.js";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "SectionMessage",
  description:
    "페이지의 특정 영역에서 사용자에게 상태·안내를 전달하는 피드백 컴포넌트. icon + title + description + action/close 슬롯 구조",
  intent:
    "영역 단위로 '주의가 필요한 상황'을 전달한다. 색상과 아이콘으로 심각도를 즉시 인지하게 하고, 필요시 행동을 제안하거나 사용자가 닫을 수 있게 한다",
  axes: {
    variant: {
      description:
        "상태의 심각도/의미. 배경 색상과 아이콘 강조 색상을 결정한다",
      options: {
        info: "일반 안내·공지. primary(blue) 계열",
        positive: "성공·완료 확인. success(green) 계열",
        cautionary: "치명적이지 않은 경고·주의. warning(orange) 계열",
        negative: "실패·에러. error(red) 계열",
        magic: "AI·프리미엄·특별 기능 강조. accent-purple 그라디언트 배경. '상세 분석 보기' 같은 CTA형 하이라이트",
        custom: "상태 의미 없음. 중립 톤. 예외적인 커스텀 메시지",
      },
    },
    size: {
      description: "메시지의 시각적 크기. 밀도와 중요도에 따라 선택",
      options: {
        md: "기본. 페이지 상단·주요 영역 안내",
        sm: "소형. 카드·폼 내부 인라인 안내",
      },
    },
  },
  tokens: {
    info: {
      background: "primary.weak-bg",
      icon: "primary.normal",
      title: "primary.normal",
      description: "label.neutral",
      rationale:
        "palette weak-bg(8% blue) + icon과 title을 primary.normal로 강조. description은 label.neutral로 유지해 정보 위계 확보",
    },
    positive: {
      background: "success.weak-bg",
      icon: "success.normal",
      title: "success.normal",
      description: "label.neutral",
      rationale: "success 계열 weak-bg + icon·title success.normal",
    },
    cautionary: {
      background: "warning.weak-bg",
      icon: "warning.normal",
      title: "warning.normal",
      description: "label.neutral",
      rationale: "warning 계열 weak-bg + icon·title warning.normal",
    },
    negative: {
      background: "error.weak-bg",
      icon: "error.normal",
      title: "error.normal",
      description: "label.neutral",
      rationale: "error 계열 weak-bg + icon·title error.normal",
    },
    magic: {
      background: "linear-gradient(135deg, accent-purple @10% → primary @10%)",
      icon: "accent-purple",
      title: "accent-purple",
      description: "accent-purple-text",
      rationale:
        "AI/프리미엄 하이라이트. accent-purple → primary(blue) 2색 대각선 그라디언트로 '특별함' + '연결된 흐름'을 표현. 단일 color weak-bg로는 낼 수 없는 시각적 차별화. Sparkles 아이콘 재사용",
    },
    custom: {
      background: "fill.normal",
      icon: "label.neutral",
      title: "label.strong",
      description: "label.neutral",
      rationale:
        "비-palette. fill.normal(6% grey) 배경. 상태 의미 없이 영역감만 제공. title은 label.strong 유지",
    },
  },
  sizes: {
    md: {
      typography: "body.sm.medium",
      minHeight: 56,
      padding: { vertical: "spacing.16", horizontal: "spacing.16" },
      radius: "radius.12",
      iconSize: 20,
      gap: "spacing.12",
      rationale:
        "기본. 페이지 영역 상단에 배치될 때의 시각적 무게. title은 body.sm.medium(15px), description은 caption.md.regular. medium weight로 label.strong과 함께 과하지 않은 위계를 만든다",
    },
    sm: {
      typography: "caption.md.medium",
      minHeight: 44,
      padding: { vertical: "spacing.10", horizontal: "spacing.12" },
      radius: "radius.10",
      iconSize: 16,
      gap: "spacing.8",
      rationale:
        "카드·폼 내부 인라인. 밀집된 UI. title은 caption.md.medium(13px)",
    },
  },
  motion: {
    enter: {
      duration: "duration.normal",
      easing: "easing.decelerate",
      rationale: "등장 시 부드럽게 감속. 사용자 주의를 끌되 거슬리지 않게",
    },
    exit: {
      duration: "duration.expressive",
      easing: "easing.default",
      type: "fade + scale + height-collapse",
      rationale:
        "닫기는 3단계 순차 모션: (1) opacity/scale로 내용이 부드럽게 사라짐 → (2) max-height/padding collapse로 영역이 줄어듦 → (3) 이웃 형제가 gap까지 포함해 자연스럽게 올라옴. 단일 fade보다 '공간의 사라짐'을 시각적으로 전달해 UI 흐름이 끊기지 않음",
    },
  },
  anatomy: {
    container: {
      element: "section.dds-section-msg",
      display: "flex, gap: sizes.gap",
      alignment: {
        default: "align-items: center — title만 있을 때 아이콘을 수직 중앙에 배치",
        stacked:
          "description 또는 actions가 있을 때 `.dds-section-msg--stacked` 추가. align-items: flex-start로 전환하고 icon에 margin-top: calc((line-height - icon-size) / 2)를 주어 title 첫 줄의 line-box 중앙에 아이콘 중앙을 정렬",
      },
      rationale:
        "짧은 title-only는 center가 자연스럽고, 2행 이상 content(긴 description이 wrap되거나 actions 포함)는 center로 두면 아이콘이 title에서 멀어져 의미적 연결이 끊긴다. MUI Alert / Polaris Banner 패턴과 동일",
    },
    icon: {
      element: "span.dds-section-msg__icon",
      position: "leading",
      style: "filled (solid shape, SVG에 fill: currentColor)",
      rationale:
        "상태를 직관적으로 전달. variant별 기본 필드 아이콘을 내부에서 제공하며, 필요시 icon(ReactNode) 또는 src(URL) prop으로 덮어쓴다. icon={null}로 명시 제거 가능",
    },
    content: {
      element: "div.dds-section-msg__content",
      display: "flex, flex-direction: column, flex: 1",
      rationale: "title + description + bottomActions 세로 스택",
    },
    title: {
      element: "p.dds-section-msg__title",
      rationale: "제목. semibold weight로 위계 형성",
    },
    description: {
      element: "p.dds-section-msg__description",
      rationale: "부연 설명. optional. label.neutral로 약한 톤",
    },
    bottomActions: {
      element: "div.dds-section-msg__actions",
      rationale:
        "description 아래 행동 버튼 슬롯. 외부에서 Button 등 전달. optional",
    },
    trailing: {
      element: "div.dds-section-msg__trailing",
      rationale: "우측 단일 액션 슬롯. bottomActions와 배타적으로 사용 권장",
    },
    closeButton: {
      element: "button.dds-section-msg__close",
      position: "trailing-end",
      rationale:
        "낮은 우선순위 메시지에만 사용. onClose prop으로 활성화. 닫기 아이콘은 내부 SVG 사용",
    },
  },
  accessibility: {
    role: "region + aria-live",
    rules: {
      info: "aria-live='polite'",
      positive: "aria-live='polite'",
      cautionary: "aria-live='polite'",
      negative: "aria-live='assertive' — 사용자가 즉시 인지해야 함",
      custom: "aria-live 지정 없음",
    },
    keyboard: {
      closeButton: "Enter/Space로 닫기 실행",
      tab: "trailing/actions/close 순서로 탐색",
    },
    aria: {
      label: "아이콘은 aria-hidden. 의미는 텍스트에서만 전달",
      closeLabel: "closeButton은 aria-label='닫기' 기본값",
    },
  },
  constraints: [
    {
      rule: "title은 필수",
      rationale:
        "메시지의 존재 이유는 명확한 요점 전달. title 없이 description만 있으면 다른 레이아웃이 적합",
    },
    {
      rule: "negative variant는 스스로 닫히지 않는다 (onClose 권장하지 않음)",
      rationale:
        "치명적 에러를 사용자가 인지하지 못한 채 사라지면 안 된다. 명시적 해결 후 페이지 로직이 직접 제거",
    },
    {
      rule: "한 영역에 SectionMessage를 2개 이상 쌓지 않는다",
      rationale:
        "메시지가 경쟁하면 우선순위가 흐려지고 시각적 잡음이 된다. 필요시 List/Menu 형태로 대체",
    },
    {
      rule: "fill.primary 버튼을 내부 action에 배치하지 않는다",
      rationale:
        "SectionMessage는 보조 피드백. 주요 CTA 역전을 방지하기 위해 weak / weak-neutral 권장",
    },
    {
      rule: "description은 2~3줄 이내로 유지",
      rationale:
        "더 긴 설명이 필요하면 별도 페이지나 Dialog가 적합. SectionMessage는 '영역 단위 공지'",
    },
    {
      rule: "bottomActions와 trailing을 동시에 사용하지 않는다",
      rationale: "행동 위치가 분산되면 사용자 판단이 느려진다",
    },
  ],
  usage: [
    {
      title: "페이지 상단 공지 (Info)",
      description:
        "페이지 진입 시 알아야 할 일반 정보. 예: '이번 주 금요일 점검이 예정되어 있습니다'",
    },
    {
      title: "작업 완료 피드백 (Positive)",
      description:
        "저장·전송 등 성공한 작업의 확인. 잠시 후 자동으로 닫히거나 사용자가 닫을 수 있다",
    },
    {
      title: "주의 경고 (Cautionary)",
      description:
        "치명적이지 않지만 주의가 필요한 상황. 예: '일부 항목이 누락되었습니다'",
    },
    {
      title: "실패 안내 (Negative)",
      description:
        "요청 실패·검증 실패 등 에러 상태. 원인과 복구 방법을 함께 제시",
    },
  ],
  dosDonts: [
    { type: "do", description: "한 문장의 명확한 title + 선택적 short description" },
    { type: "do", description: "행동이 필요한 경우 weak/weak-neutral 버튼을 bottomActions 또는 trailing에 배치" },
    { type: "do", description: "negative는 사용자가 인지·복구할 때까지 유지" },
    { type: "dont", description: "title 없이 description만 사용하지 않는다" },
    { type: "dont", description: "한 화면에 여러 SectionMessage를 동시에 쌓지 않는다" },
    { type: "dont", description: "negative를 사용자 조작 없이 자동으로 닫지 않는다" },
    { type: "dont", description: "Toast가 적합한 짧은 알림에 SectionMessage를 남용하지 않는다" },
  ],
  relationships: {
    "vs Toast": {
      summary:
        "SectionMessage는 '영역 고정' 피드백. Toast는 '글로벌 임시' 피드백",
      rules: [
        "페이지 또는 카드 안에 고정되어 스크롤과 함께 움직여야 하면 → SectionMessage",
        "일시적으로 화면 모서리에 떴다가 사라져야 하면 → Toast",
        "사용자가 조치할 때까지 유지되어야 하면 → SectionMessage",
      ],
    },
    "vs Dialog": {
      summary: "SectionMessage는 '비차단' 안내, Dialog는 '차단' 확인",
      rules: [
        "사용자 흐름을 막아야 하는 중대한 선택 → Dialog",
        "흐름을 유지한 채 전달할 안내 → SectionMessage",
      ],
    },
  },
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type SectionMessageVariant =
  | "info"
  | "positive"
  | "cautionary"
  | "negative"
  | "magic"
  | "custom";
export type SectionMessageSize = "md" | "sm";

export interface SectionMessageProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** 메시지 제목 (필수) */
  title: ReactNode;
  /** 부연 설명 (선택) */
  description?: ReactNode;
  /** 상태/의미 */
  variant?: SectionMessageVariant;
  /** 크기 */
  size?: SectionMessageSize;
  /** ReactNode 아이콘 (SVG 컴포넌트, 라이브러리 아이콘 등) */
  icon?: ReactNode;
  /** 이미지 URL (SVG, PNG 등). icon과 src 중 하나만 사용 */
  src?: string;
  /** 하단 액션 슬롯 — Button(s). description 아래에 표시 */
  actions?: ReactNode;
  /** 우측 단일 액션 슬롯 — Button. content 오른쪽에 표시 */
  trailing?: ReactNode;
  /** 닫기 버튼 활성화. 콜백이 있으면 내부에 close 버튼 렌더링 */
  onClose?: () => void;
  /** 닫기 버튼 aria-label */
  closeLabel?: string;
}

const ARIA_LIVE: Record<SectionMessageVariant, "polite" | "assertive" | undefined> = {
  info: "polite",
  positive: "polite",
  cautionary: "polite",
  negative: "assertive",
  magic: undefined,
  custom: undefined,
};

function CloseIcon() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Default filled variant icons ── */

function InfoFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.09998 12.0001C2.09998 6.53248 6.53234 2.1001 11.9999 2.1001C17.4675 2.1001 21.8999 6.53248 21.8999 12.0001C21.8999 17.4677 17.4675 21.9001 11.9999 21.9001C6.53234 21.9001 2.09998 17.4677 2.09998 12.0001ZM12.9999 8C12.9999 8.55228 12.5522 9 11.9999 9C11.4476 9 10.9999 8.55228 10.9999 8C10.9999 7.44772 11.4476 7 11.9999 7C12.5522 7 12.9999 7.44772 12.9999 8ZM12 10.6C12.4971 10.6 12.9 11.0029 12.9 11.5V16C12.9 16.4971 12.4971 16.9 12 16.9C11.503 16.9 11.1 16.4971 11.1 16V11.5C11.1 11.0029 11.503 10.6 12 10.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PositiveFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 21.9001C17.4675 21.9001 21.9 17.4677 21.9 12.0001C21.9 6.53248 17.4675 2.1001 12 2.1001C6.53234 2.1001 2.09998 6.53248 2.09998 12.0001C2.09998 17.4677 6.53234 21.9001 12 21.9001ZM16.6364 9.63642C16.9879 9.98499 16.9879 10.5498 16.6364 10.8984L10.9061 16.5669C10.5546 16.9154 9.98378 16.9154 9.63229 16.5669L7.36365 14.3222C7.01217 13.9737 7.01217 13.4088 7.36365 13.0603C7.71514 12.7117 8.286 12.7117 8.63748 13.0603L10.2692 14.6747L15.3626 9.63642C15.7141 9.28784 16.2849 9.28784 16.6364 9.63642Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CautionaryFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.8203 3.10033C11.5711 2.76604 12.4285 2.76604 13.1793 3.10033C13.7027 3.33333 14.0805 3.76043 14.4088 4.22516C14.7343 4.68589 15.0924 5.30622 15.5282 6.06096L20.639 14.9133C21.0748 15.668 21.4329 16.2883 21.6692 16.8006C21.9075 17.3173 22.0885 17.858 22.0286 18.4277C21.9427 19.2451 21.514 19.9877 20.8491 20.4708C20.3856 20.8075 19.8268 20.9211 19.2602 20.9731C18.6984 21.0246 17.9821 21.0246 17.1106 21.0246H6.88896C6.01747 21.0246 5.30117 21.0246 4.73942 20.9731C4.17278 20.9211 3.614 20.8075 3.15055 20.4708C2.48563 19.9877 2.05693 19.2451 1.97102 18.4277C1.91114 17.858 2.09211 17.3173 2.33041 16.8006C2.56666 16.2883 2.92482 15.668 3.36057 14.9132L8.47142 6.06097C8.90715 5.30622 9.26529 4.68589 9.5908 4.22516C9.91914 3.76043 10.2969 3.33333 10.8203 3.10033ZM12 8.09961C12.497 8.09961 12.9 8.50255 12.9 8.99961V12.9996C12.9 13.4967 12.497 13.8996 12 13.8996C11.5029 13.8996 11.1 13.4967 11.1 12.9996V8.99961C11.1 8.50255 11.5029 8.09961 12 8.09961ZM12.9998 16.4996C12.9998 17.0519 12.5521 17.4996 11.9998 17.4996C11.4476 17.4996 10.9998 17.0519 10.9998 16.4996C10.9998 15.9473 11.4476 15.4996 11.9998 15.4996C12.5521 15.4996 12.9998 15.9473 12.9998 16.4996Z"
        fill="currentColor"
      />
    </svg>
  );
}

function NegativeFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.09991 12.0001C2.09991 6.53248 6.53228 2.1001 11.9999 2.1001C17.4675 2.1001 21.8998 6.53248 21.8998 12.0001C21.8998 17.4677 17.4675 21.9001 11.9999 21.9001C6.53228 21.9001 2.09991 17.4677 2.09991 12.0001ZM12 7.1C12.497 7.1 12.9 7.50294 12.9 8V12.5C12.9 12.9971 12.497 13.4 12 13.4C11.5029 13.4 11.1 12.9971 11.1 12.5V8C11.1 7.50294 11.5029 7.1 12 7.1ZM12.9998 16C12.9998 16.5523 12.5521 17 11.9998 17C11.4476 17 10.9999 16.5523 10.9999 16C10.9999 15.4477 11.4476 15 11.9998 15C12.5521 15 12.9998 15.4477 12.9998 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CustomFilledIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M8.6014 7.18066C9.00317 6.9696 9.50312 6.96646 9.90414 7.18066C10.1938 7.33541 10.3902 7.60413 10.5301 7.89551C10.63 8.10351 10.733 8.378 10.8426 8.66797L11.325 9.94531C11.6703 10.8589 11.7941 11.1646 11.9705 11.4141C12.1407 11.6544 12.3503 11.865 12.5907 12.0352C12.8401 12.2116 13.1465 12.3343 14.0604 12.6797L15.3377 13.1621C15.6278 13.2717 15.9022 13.3747 16.1102 13.4746C16.2828 13.5575 16.6312 13.7347 16.8241 14.1016C17.0381 14.5093 17.0382 14.9967 16.8241 15.4043C16.6312 15.7705 16.2827 15.9474 16.1102 16.0303C15.9022 16.1301 15.6277 16.2332 15.3377 16.3428L14.0604 16.8252C13.146 17.1708 12.8402 17.2942 12.5907 17.4707C12.3505 17.6407 12.1406 17.8506 11.9705 18.0908C11.7942 18.3402 11.6703 18.6469 11.325 19.5605L10.8426 20.8379C10.733 21.1279 10.63 21.4025 10.5301 21.6104C10.4472 21.783 10.2705 22.1315 9.90414 22.3242C9.70035 22.4312 9.47643 22.4844 9.25277 22.4844C9.02905 22.4844 8.80515 22.4312 8.6014 22.3242C8.23474 22.1315 8.05743 21.7831 7.97445 21.6104C7.87459 21.4024 7.77155 21.1279 7.66195 20.8379L7.17953 19.5605C6.83422 18.6468 6.7114 18.3403 6.535 18.0908C6.36485 17.8504 6.15432 17.6409 5.9139 17.4707C5.66442 17.2942 5.35903 17.1706 4.44515 16.8252L3.16781 16.3428C2.87772 16.2331 2.60338 16.1302 2.39535 16.0303C2.22286 15.9474 1.87348 15.771 1.68051 15.4043C1.46639 14.9968 1.46658 14.5091 1.68051 14.1016C1.8733 13.7346 2.22257 13.5576 2.39535 13.4746C2.6033 13.3748 2.87789 13.2717 3.16781 13.1621L4.44515 12.6797C5.35836 12.3346 5.66452 12.2115 5.9139 12.0352C6.15435 11.865 6.36482 11.6545 6.535 11.4141C6.7114 11.1647 6.83439 10.8585 7.17953 9.94531L7.66195 8.66797C7.77148 8.37815 7.87464 8.10348 7.97445 7.89551C8.05733 7.72297 8.2345 7.37361 8.6014 7.18066Z"
        fill="currentColor"
      />
      <path
        d="M17.2225 2.23535C17.3528 2.23529 17.4831 2.25836 17.6063 2.30664L17.7274 2.36328L17.8348 2.43262C18.0672 2.60614 18.1661 2.84967 18.1981 2.9248C18.2539 3.05615 18.3102 3.22554 18.3631 3.38574L18.5887 4.07031C18.7883 4.67455 18.8464 4.82573 18.9266 4.94336C19.0109 5.06677 19.1176 5.17455 19.2411 5.25879C19.3587 5.339 19.5108 5.39604 20.1151 5.5957L20.7987 5.82227C20.959 5.87523 21.1292 5.93048 21.2606 5.98633C21.336 6.0184 21.5794 6.11744 21.7528 6.34961L21.8221 6.45801L21.8778 6.57812C21.9904 6.86515 21.9722 7.19118 21.8221 7.46582C21.6528 7.7748 21.3472 7.89972 21.2606 7.93652C21.1293 7.99231 20.9588 8.04865 20.7987 8.10156L20.1151 8.32715C19.5112 8.52668 19.3587 8.58488 19.2411 8.66504C19.1179 8.74922 19.0108 8.8563 18.9266 8.97949C18.8465 9.09709 18.7882 9.24966 18.5887 9.85352L18.3631 10.5371C18.3102 10.6973 18.2539 10.8678 18.1981 10.999C18.1613 11.0856 18.0371 11.3909 17.7274 11.5605C17.5706 11.6463 17.3968 11.6895 17.2235 11.6895C17.05 11.6895 16.8765 11.6463 16.7196 11.5605C16.4092 11.3907 16.2846 11.0853 16.2479 10.999C16.1921 10.8677 16.1368 10.6974 16.0838 10.5371L15.8573 9.85352C15.6576 9.24918 15.6006 9.09713 15.5203 8.97949C15.436 8.85597 15.3284 8.74937 15.2049 8.66504C15.0873 8.58481 14.9361 8.5268 14.3319 8.32715L13.6473 8.10156C13.4871 8.04863 13.3177 7.99233 13.1864 7.93652C13.1005 7.90001 12.7949 7.77619 12.6248 7.46582C12.4532 7.15205 12.4534 6.77186 12.6248 6.45801L12.6942 6.34961C12.7157 6.32083 12.7383 6.29338 12.7616 6.26855C12.9251 6.09398 13.1203 6.01439 13.1864 5.98633C13.3176 5.93062 13.4874 5.87511 13.6473 5.82227L14.3319 5.5957C14.9348 5.39648 15.0874 5.33879 15.2049 5.25879C15.3282 5.17458 15.4361 5.06663 15.5203 4.94336C15.6004 4.82583 15.658 4.67328 15.8573 4.07031L16.0838 3.38574C16.1367 3.22581 16.1922 3.05599 16.2479 2.9248C16.2845 2.83861 16.4102 2.5328 16.7196 2.36328L16.8397 2.30664C16.8701 2.29473 16.9013 2.28435 16.9325 2.27539C16.9955 2.25727 17.0601 2.24534 17.1248 2.23926C17.1572 2.23624 17.19 2.23535 17.2225 2.23535Z"
        fill="currentColor"
      />
    </svg>
  );
}

const DEFAULT_ICON: Record<SectionMessageVariant, () => ReactNode> = {
  info: InfoFilledIcon,
  positive: PositiveFilledIcon,
  cautionary: CautionaryFilledIcon,
  negative: NegativeFilledIcon,
  magic: CustomFilledIcon,
  custom: CustomFilledIcon,
};

export function SectionMessage({
  title,
  description,
  variant = "info",
  size = "md",
  icon,
  src,
  actions,
  trailing,
  onClose,
  closeLabel = "닫기",
  className = "",
  ...rest
}: SectionMessageProps) {
  const [closing, setClosing] = useState(false);
  const handleCloseClick = () => {
    if (closing) return;
    setClosing(true);
  };
  const handleAnimationEnd = (e: AnimationEvent<HTMLElement>) => {
    // 닫기 애니메이션이 끝난 후에만 parent의 onClose 호출
    if (closing && e.animationName === "dds-section-msg-exit") {
      onClose?.();
    }
  };

  const stacked = Boolean(description) || Boolean(actions);
  const cls = [
    "dds-section-msg",
    `dds-section-msg--${variant}`,
    `dds-section-msg--${size}`,
    stacked && "dds-section-msg--stacked",
    closing && "dds-section-msg--closing",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const DefaultIcon = DEFAULT_ICON[variant];
  const iconContent = src ? (
    <img src={src} alt="" aria-hidden="true" />
  ) : icon !== undefined ? (
    icon
  ) : (
    <DefaultIcon />
  );
  const iconNode =
    iconContent === null ? null : (
      <span className="dds-section-msg__icon" aria-hidden="true">
        {iconContent}
      </span>
    );

  return (
    <section
      className={cls}
      role="region"
      aria-live={ARIA_LIVE[variant]}
      onAnimationEnd={handleAnimationEnd}
      {...rest}
    >
      {iconNode}
      <div className="dds-section-msg__content">
        <p className="dds-section-msg__title">{title}</p>
        {description && (
          <p className="dds-section-msg__description">{description}</p>
        )}
        {actions && <div className="dds-section-msg__actions">{actions}</div>}
      </div>
      {trailing && <div className="dds-section-msg__trailing">{trailing}</div>}
      {onClose && (
        <button
          type="button"
          className="dds-section-msg__close"
          onClick={handleCloseClick}
          aria-label={closeLabel}
        >
          <CloseIcon />
        </button>
      )}
    </section>
  );
}
