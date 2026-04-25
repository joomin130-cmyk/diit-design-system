export interface ComponentMeta {
  name: string;
  description: string;
  intent: string;

  axes?: Record<string, {
    description: string;
    options: Record<string, string>;
  }>;

  variants?: Record<string, {
    description: string;
    tokens?: Record<string, any>;
    [key: string]: any;
  }>;

  tokens?: Record<string, any>;
  sizes?: Record<string, any>;
  states?: Record<string, any>;
  display?: Record<string, string>;
  responsive?: Record<string, any>;
  anatomy?: Record<string, any>;
  subComponents?: Record<string, any>;
  accessibility?: Record<string, any>;

  motion?: Record<string, {
    scale?: string;
    duration?: string;
    easing?: string;
    type?: string;
    rationale: string;
    [key: string]: any;
  }>;

  constraints?: Array<{
    rule: string;
    rationale: string;
  }>;

  /** 사용 가이드 — 특정 상황에서 어떻게 사용하는지 설명 */
  usage?: Array<{
    title: string;
    description: string;
  }>;

  /** Do / Don't 가이드 */
  dosDonts?: Array<{
    type: "do" | "dont";
    description: string;
  }>;

  /** 계층 구조 — 컴포넌트 간 우선순위 관계 */
  hierarchy?: Array<{
    level: string;
    description: string;
  }>;

  /** 다른 컴포넌트와의 관계. 역할이 겹칠 수 있는 컴포넌트 간 선택 기준 */
  relationships?: Record<string, {
    summary: string;
    rules?: string[];
    decision?: string[];
    [key: string]: any;
  }>;

  /** 컴포넌트별 추가 메타 필드 — 새로운 사양 카테고리(customProperties 등)를 허용 */
  [key: string]: any;
}
