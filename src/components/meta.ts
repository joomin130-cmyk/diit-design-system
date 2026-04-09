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
  }>;

  tokens?: Record<string, any>;
  sizes?: Record<string, any>;
  states?: Record<string, any>;
  display?: Record<string, string>;
  anatomy?: Record<string, any>;
  subComponents?: Record<string, any>;
  accessibility?: Record<string, any>;

  motion?: Record<string, {
    scale?: string;
    duration?: string;
    easing?: string;
    type?: string;
    rationale: string;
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
}
