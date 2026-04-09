import type { ReactNode, HTMLAttributes } from "react";
import type { ComponentMeta } from "../meta.js";
import "./Card.css";

// ── Spec ──────────────────────────────────────────────────────
export const meta = {
  name: "Card",
  description:
    "관련 콘텐츠를 시각적으로 묶어 하나의 영역으로 인지시키는 정적 컨테이너. variant로 표면 스타일을, size로 내부 여백과 곡률을 결정한다",
  intent:
    "콘텐츠 간 경계를 만들어 정보 밀도가 높은 화면에서 사용자가 영역을 빠르게 구분할 수 있게 한다",
  axes: {
    variant: {
      description: "표면 스타일. 주변 맥락에 따라 카드의 존재감을 조절한다",
      options: {
        outlined:
          "테두리로 영역 구분. 배경이 있는 페이지에서 사용. 가장 보편적",
        elevated:
          "그림자로 부유감 표현. 배경과의 분리가 필요할 때",
        surface:
          "흰 배경만. 보더/쉐도우 없이 면(面)만으로 영역 구분. 배경색이 있는 페이지에서 사용",
        filled:
          "채워진 배경(fill.normal). 흰 배경 위에서 영역을 구분할 때",
        glass:
          "반투명 배경 + backdrop-blur. 프로스티드 글래스 효과. 콘텐츠 위에 떠 있는 패널",
      },
    },
  },
  tokens: {
    outlined: {
      background: "background.elevated",
      border: "line.normal",
      rationale:
        "흰 배경 + 8% 테두리. 가장 일반적인 카드 표현. 배경색이 있는 페이지에서 영역을 구분",
    },
    elevated: {
      background: "background.elevated",
      elevation: "elevation.low",
      rationale:
        "흰 배경 + low shadow. 페이지 배경에서 시각적으로 떠 있는 느낌",
    },
    surface: {
      background: "background.elevated",
      rationale:
        "흰 배경만. 보더/쉐도우 없이 면만으로 영역 구분. 배경색이 있는 페이지에서 카드 형태를 만든다",
    },
    filled: {
      background: "fill.normal",
      rationale:
        "6% grey 배경. 흰 배경 위에서 테두리 없이 영역감만 제공",
    },
    glass: {
      background: "material.regular (rgba(255,255,255,0.7))",
      blur: "backdrop-filter: blur(30px)",
      border: "rgba(253,253,255,0.75)",
      elevation: "0px 16px 60px rgba(0,27,55,0.1)",
      rationale:
        "반투명 흰색 + 블러. 배경이 비치는 프로스티드 글래스 효과. Menu 패널과 동일한 표면",
    },
  },
  sizes: {
    large: {
      padding: "spacing.20",
      radius: "radius.20",
      rationale: "넉넉한 여백. 대시보드 메인 카드, stat 그룹 등",
    },
    medium: {
      padding: "spacing.16",
      radius: "radius.16",
      rationale: "기본값. 범용 콘텐츠 카드",
    },
    small: {
      padding: "spacing.12",
      radius: "radius.12",
      rationale: "밀집된 UI. 리스트 아이템, 인라인 카드",
    },
  },
  anatomy: {
    container: {
      element: "div",
      overflow: "hidden",
      rationale:
        "overflow:hidden으로 내부 콘텐츠가 radius를 넘지 않도록 한다",
    },
    header: {
      element: "div.dds-card__header",
      display: "flex, align-items: center, justify-content: space-between",
      gap: "spacing.8",
      marginBottom: "spacing.12",
      rationale:
        "title + description을 좌측에, action을 우측에 배치. header slot 사용 시 이 구조를 대체",
    },
    title: {
      element: "div.dds-card__title",
      color: "label.normal",
      rationale: "카드의 주제를 한 줄로 전달. titleSize로 타이포그래피 조절",
      sizes: {
        lg: { typography: "sub-body.lg.semibold", rationale: "대시보드 메인 카드 등 강조" },
        md: { typography: "body.sm.semibold", rationale: "기본값" },
        sm: { typography: "caption.md.semibold", rationale: "밀집 UI, 보조 카드" },
      },
    },
    description: {
      element: "div.dds-card__description",
      typography: "caption.md.regular",
      color: "label.neutral",
      rationale: "title의 부연 설명. 없어도 됨",
    },
  },
  accessibility: {
    role: "기본 div. 의미적 역할이 필요하면 사용처에서 role/aria 추가",
    keyboard: "카드 자체는 인터랙티브하지 않음. 내부 요소가 포커스 담당",
  },
  constraints: [
    {
      rule: "카드 내부 padding은 size prop으로만 결정. 인라인 style로 override 금지",
      rationale:
        "일관된 여백이 깨지면 카드 간 정렬이 무너진다",
    },
    {
      rule: "elevated variant를 중첩 사용 금지",
      rationale:
        "그림자 위에 그림자는 시각적 노이즈를 만든다",
    },
    {
      rule: "카드 안에 카드를 넣을 때는 내부 카드를 filled variant로 사용",
      rationale:
        "중첩 시 outlined/elevated는 시각적으로 충돌한다. filled가 자연스러운 계층감을 만든다",
    },
  ],
  usage: [
    {
      title: "Stat group",
      description:
        "여러 StatItem을 가로로 나열하는 컨테이너. divider로 영역을 구분한다",
    },
    {
      title: "Content section",
      description:
        "폼, 리스트, 설정 등 관련 콘텐츠를 하나의 영역으로 묶는다",
    },
    {
      title: "Nested card",
      description:
        "카드 안에 하위 영역이 필요할 때 filled variant로 사용한다",
    },
  ],
  dosDonts: [
    {
      type: "do",
      description:
        "outlined를 기본값으로 사용하고, 맥락에 따라 variant를 선택한다",
    },
    {
      type: "do",
      description:
        "카드 내부 레이아웃은 flex/grid로 사용처에서 제어한다",
    },
    {
      type: "dont",
      description: "elevated 카드를 중첩하지 않는다",
    },
    {
      type: "dont",
      description:
        "카드에 직접 onClick을 달지 않는다. 인터랙티브가 필요하면 내부 요소에 행동을 부여한다",
    },
  ],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────────────────────

export type CardVariant = "outlined" | "elevated" | "surface" | "filled" | "glass";
export type CardSize = "small" | "medium" | "large";
export type CardTitleSize = "sm" | "md" | "lg";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CardVariant;
  size?: CardSize;
  /** padding 없이 콘텐츠를 가득 채울 때 */
  noPadding?: boolean;
  /** 카드 제목 */
  title?: ReactNode;
  /** 제목 타이포그래피 크기. 카드 size와 독립적으로 조절 */
  titleSize?: CardTitleSize;
  /** 제목 아래 부연 설명 */
  description?: ReactNode;
  /** 헤더 우측 액션 영역 (버튼, 아이콘 등) */
  action?: ReactNode;
  /** 커스텀 헤더. 지정하면 title/description/action을 무시한다 */
  header?: ReactNode;
  children?: ReactNode;
}

export function Card({
  variant = "outlined",
  size = "medium",
  noPadding = false,
  title,
  titleSize = "md",
  description,
  action,
  header,
  children,
  className = "",
  ...rest
}: CardProps) {
  const cls = [
    "dds-card",
    `dds-card--${variant}`,
    `dds-card--${size}`,
    noPadding && "dds-card--no-padding",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const hasHeader = header || title || description || action;

  const titleCls = `dds-card__title dds-card__title--${titleSize}`;

  const headerNode = header ? (
    <div className="dds-card__header">{header}</div>
  ) : hasHeader ? (
    <div className="dds-card__header">
      <div className="dds-card__header-text">
        {title && <div className={titleCls}>{title}</div>}
        {description && <div className="dds-card__description">{description}</div>}
      </div>
      {action && <div className="dds-card__action">{action}</div>}
    </div>
  ) : null;

  return (
    <div className={cls} {...rest}>
      {headerNode}
      {children}
    </div>
  );
}
