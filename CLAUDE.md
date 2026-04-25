# diit Design System

## 핵심 철학

값(value)보다 의도(intent)가 먼저다.
에이전트는 `blue-8`이 아니라 `primary.normal`을 참조한다.
새 토큰을 만들기 전에, 기존 토큰의 조합으로 해결되는지 먼저 판단한다.
**코드가 곧 스펙이다.** TSX 파일 하나가 설계 의도 + 구현 + 문서의 유일한 source of truth다.
**meta가 먼저, CSS가 따른다.** meta에 수치를 확정한 뒤, CSS는 그대로 옮긴다.

---

## 프로젝트 구조

```
New dds/
├── design-system/              ← 토큰 원본 (JSON)
│   ├── raw/                    ← 원본 팔레트 (colors.json)
│   ├── semantic/               ← 시멘틱 토큰 7종 (colors, spacing, radius, border, elevation, typography, motion)
│   └── constraints/            ← rules.json
│
├── src/
│   ├── tokens/                 ← CSS 변수 (자동 생성, 직접 수정 금지)
│   │   ├── colors.css          ← palette 파생 + 시멘틱 컬러
│   │   ├── spacing.css         ← px 기반 (0~64)
│   │   ├── radius.css          ← px 기반 (0~24 + full)
│   │   ├── border.css          ← none~heavy
│   │   ├── elevation.css       ← none~sticky
│   │   ├── typography.css      ← font-family + 20역할 size/height
│   │   ├── motion.css          ← duration, easing, scale + prefers-reduced-motion
│   │   ├── index.css           ← @import 전체
│   │   └── generated.ts        ← TS 상수 (typography 값)
│   │
│   ├── components/             ← React 컴포넌트 (코드 = 스펙)
│   │   ├── meta.ts             ← ComponentMeta 타입 정의
│   │   ├── index.ts            ← 전체 export + ALL_COMPONENT_META
│   │   ├── Button/             ← 레퍼런스 구현. 새 컴포넌트 작성 시 이 패턴을 따른다
│   │   ├── IconButton/         ← 아이콘 전용 버튼. src(URL) 입력 패턴의 레퍼런스
│   │   └── Input/
│   │
│   └── docs/                   ← 문서 사이트 (Vite, localhost:3456)
│
├── scripts/
│   ├── build-tokens.ts         ← semantic/ JSON → src/tokens/ CSS 변환
│   └── validate-meta.ts        ← meta ↔ CSS 정합성 자동 검증
│
├── CLAUDE.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 코드 = 스펙 패턴

각 컴포넌트의 TSX 파일이 유일한 source of truth다.

```tsx
// src/components/{Name}/{Name}.tsx
import type { ComponentMeta } from "../meta.js";
import "./{Name}.css";

// ── Spec ──────────────────────────────────────
export const meta = {
  name: "{Name}",
  description: "...",
  intent: "...",
  tokens: { /* 시멘틱 토큰 매핑 */ },
  sizes: { /* typography/padding/radius — CSS의 유일한 source of truth */ },
  motion: { /* 모션 토큰 조합 */ },
  constraints: [{ rule: "...", rationale: "..." }],
} satisfies ComponentMeta;
// ── End Spec ──────────────────────────────────

export function {Name}({ ... }: {Name}Props) { ... }
```

---

## 의사결정 트리

### 토큰 선택

```
1. 새 토큰이 필요한가?
   → 기존 토큰의 조합으로 해결되는지 먼저 판단
   → 새 역할이면 semantic/ 추가 → pnpm build:tokens

2. 어떤 색상 토큰을 쓸까?
   ├─ 인터랙티브 + 색상 의미 있음 (버튼 fill/weak 등) → palette 토큰
   ├─ 인터랙티브 + 색상 의미 없음 (neutral variant)   → 범용 토큰 (fill, label)
   └─ 정적 컴포넌트 (카드, 텍스트 등)                  → 범용 토큰 (label, background, line, fill)

3. palette인가, 비-palette인가? (hover/pressed 구현 방식이 달라짐)
   ├─ palette: variant가 특정 색상 계열에 속함 (fill.primary, weak.danger 등)
   │   → 직접 background 변경 (--color-{name}-hover)
   ├─ 비-palette: 중립/범용 variant (weak-neutral, outline, ghost 등)
   │   → ::after 오버레이 (--color-interaction-hover)
   └─ 판단 기준: 배경색이 palette 파생 토큰이면 palette, 아니면 비-palette

4. disabled를 어떻게 처리할까?
   → 항상 ::after + --color-interaction-disabled 오버레이
   → opacity 사용 금지 (모든 컴포넌트 공통)

5. 모션이 필요한가?
   ├─ 클릭/탭 가능한 요소 → 비대칭 press 모션 필수
   │   press-down: duration.fast + easing.default
   │   release: duration.expressive + easing.spring
   │   scale: 일반 버튼 → scale.press, 작은 요소 → scale.press-sm
   ├─ 상태 전환 → duration.fast + easing.default
   └─ 등장/퇴장 → duration.normal + easing.decelerate / easing.accelerate

6. 아이콘을 받는 컴포넌트인가?
   → icon(ReactNode) + src(URL) 두 방식 모두 지원 (아래 공통 패턴 참조)
```

### 판단 기준

1. 지금 정하려는 게 "값"인가, "역할"인가?
2. 역할이 먼저 없다면 → 역할부터 정한다
3. 새 역할인가, 기존 역할의 조합인가?
4. 조합이라면 → 새 토큰 없이 meta의 토큰 매핑으로 해결
5. 새 역할이라면 → semantic/ 토큰 추가 → `pnpm build:tokens` → 컴포넌트
6. 새 variant/prop이 cross-component 패턴인가? → 해당 패턴을 쓰는 기존 컴포넌트에도 동시 적용

---

## 공통 패턴

새 컴포넌트 설계 시 해당 패턴이 적용되는지 먼저 확인한다. 적용 가능하면 그대로 따른다.

### 아이콘 입력

아이콘을 받는 모든 컴포넌트는 두 가지 방식을 지원한다:

```tsx
// 1. ReactNode — SVG 컴포넌트, lucide-react 등 라이브러리 아이콘
icon?: ReactNode;

// 2. URL — 이미지 src (SVG, PNG 등)
src?: string;
```

**구현 규칙:**
- `src`가 있으면 `<img src={src} alt="" aria-hidden="true" />` 렌더링
- `icon`과 `src` 중 하나만 사용 (`src` 우선)
- 아이콘 크기는 CSS로 제어 (`.{prefix}__icon` 의 width/height)
- SVG/img 공통: `width: 100%; height: 100%; display: block`

**적용 컴포넌트:** Button, IconButton (이후 아이콘 포함 컴포넌트에 동일 적용)

### weak-neutral variant

색상 의미 없이 범용 보조 역할이 필요할 때 사용하는 cross-component variant.

| 속성 | 토큰 | 비고 |
|---|---|---|
| 배경 | `fill.normal` (grey 6%) | 영역감만 제공 |
| 텍스트/아이콘 | `label.neutral` (#6B7684) | 강하지 않은 중립 톤 |
| hover | `::after` + `interaction.hover` | 비-palette |
| pressed | `::after` + `interaction.pressed` | 비-palette |
| disabled | `::after` + `interaction.disabled` | 공통 |

**판단:** weak-neutral은 비-palette다. palette 파생 토큰(primary.*, error.*)을 사용하지 않으므로 hover/pressed는 반드시 `::after` 오버레이.

**적용 컴포넌트:** Button, IconButton (이후 variant 축이 있는 인터랙티브 컴포넌트에 적용 검토)

### Floating panel (드롭다운·팝오버·시트)

Floating UI 기반으로 떠있는 패널을 만들 때의 **필수** 패턴. Menu, DatePicker가 레퍼런스.

**1. 공용 훅 사용**
```tsx
import { usePanelTransition } from "../_shared/usePanelTransition.js";

const floating = useFloating({ open, ... });
const { visible, open: mounted, closing } = usePanelTransition({
  open,
  isPositioned: floating.isPositioned,
});
```
- `isPositioned` 게이팅으로 첫 open도 두 번째 open과 동일하게 자연스럽게 열림 (위치가 확정된 뒤에만 `--open` 클래스 플립)
- `visible=false`면 DOM 렌더 X, `visible=true && !mounted`면 닫힘 상태로 렌더, `mounted=true`면 열림, `closing=true`면 퇴장 중

**2. Scale은 반드시 `transform`에 조립 (CSS `scale` 개별 속성 금지)**
```tsx
// ❌ 금지 — translate와 scale이 합성되며 translate 값이 스케일되어 top-left가 이동
style={{ ...floating.floatingStyles, scale: mounted ? 1 : 0.75 }}

// ✅ JS에서 transform에 직접 조립
const scaleVal = closing ? 0.75 : mounted ? 1 : 0.75;
const baseTransform = floating.floatingStyles.transform || "";
style={{
  ...floating.floatingStyles,
  transform: `${baseTransform} scale(${scaleVal})`,
  transformOrigin: "top left", // placement에 따라 매핑 (아래 표)
}}
```
`transform: translate() scale()`은 오른쪽부터 적용되어 로컬 (0,0)이 항상 translate 목적지에 매핑 → top-left 고정.

**3. CSS base 클래스에 `transition: transform` 금지**
- Floating UI가 positioning phase에서 `transform`을 업데이트할 때 transition이 걸려있으면 그 변화가 애니메이션되어 "좌측 상단에서 날아오는" 버그 발생
- `transition`은 **반드시** `--open` / `--closing` 클래스에서만 선언
```css
/* ✅ */
.dds-xxx__panel {
  opacity: 0;
  pointer-events: none;
  /* transition 없음 */
}
.dds-xxx__panel--open {
  opacity: 1;
  pointer-events: auto;
  transition:
    opacity var(--motion-duration-slow) var(--motion-easing-decelerate),
    transform var(--motion-duration-slow) var(--motion-easing-decelerate);
}
.dds-xxx__panel--closing {
  opacity: 0;
  pointer-events: none;
  transition:
    opacity var(--motion-duration-expressive) var(--motion-easing-default),
    transform var(--motion-duration-expressive) var(--motion-easing-default);
}
```

**4. transform-origin 표준 매핑 (placement별 "트리거 인접 corner")**

| Floating UI placement | transform-origin |
|---|---|
| `bottom-start` | `top left` |
| `bottom` | `top center` |
| `bottom-end` | `top right` |
| `top-start` | `bottom left` |
| `top` | `bottom center` |
| `top-end` | `bottom right` |
| `left-*` | `right ...` |
| `right-*` | `left ...` |

Menu는 `transformOriginMap`에 이 매핑이 있음. DatePicker는 `bottom-start` 고정이라 `top left`만.

**5. Close duration은 훅 인자와 CSS가 일치**
- 기본 240ms (`duration.expressive` + `easing.default`). 훅은 `closeDurationMs` prop으로 조정 가능
- CSS의 `--closing` transition duration과 반드시 같게

**레퍼런스 구현:** `src/components/Menu/Menu.tsx` + `src/components/DatePicker/DatePicker.tsx`

---

## 공용 유틸리티 (`src/components/_shared/`)

`_shared/` 디렉토리에는 2개 이상 컴포넌트에서 반복되는 패턴을 올린다. 1개 컴포넌트만 쓰는 로직은 로컬 유지.

| 파일 | 용도 |
|---|---|
| `usePanelTransition.ts` | Floating UI 기반 패널 open/close 상태 머신 (Menu, DatePicker) |
| `useMediaQuery.ts` | CSS media query 반응 훅 (SSR 호환) |
| `cx.ts` | 조건부 className 조립 헬퍼. `cx("a", cond && "b", className)` |

새 유틸을 추가할 때:
1. 2+ 컴포넌트에서 실제 반복되는지 확인
2. `_shared/`에 파일 생성 + JSDoc으로 사용법·계약 명시
3. 기존 컴포넌트를 한 곳이라도 마이그레이션해 동작 검증
4. 이 표에 한 줄 추가

---

## CSS 작성 규칙

1. **`src/tokens/`의 `var()` 직접 참조.** `:root` 재선언 금지
2. **레퍼런스 구현 참고**: `src/components/Button/Button.css`
3. **palette 색상의 hover/pressed**: 직접 `background` 변경. `::after` 오버레이 불필요
4. **비-palette 컴포넌트의 hover**: `::after` 오버레이로 적용
5. **weak variant 배경**: `var(--color-{name}-weak-bg)` 참조. rgba 하드코딩 금지
6. **disabled**: `::after`에 `--color-interaction-disabled` 오버레이 (공통)
7. **Focus ring**: `outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset);` — 절대 하드코딩 금지. 토큰은 `src/tokens/border.css`에 정의
8. **`prefers-reduced-motion`**: 컴포넌트에 `@media (prefers-reduced-motion)` 블록 **추가 금지**. `src/tokens/motion.css`의 글로벌 규칙이 `--motion-duration-*`를 0ms로 만들어 transition을 자동 instant 처리한다. 예외는 keyframe `@animation`의 `animation-duration`만 — 글로벌 규칙이 animation엔 적용 안 됨
9. **size 스펙은 root modifier에**: `.{prefix}--{size} { min-height, padding, font-size, line-height, font-weight, border-radius }` 형태. 하위 요소에 사이즈별 변형이 필요하면 별도 element modifier(`.{prefix}__label--sm` 등) 사용 — validator가 size rule로 오인하지 않게
10. **주석에 `.dds-{prefix}--{word}` 문자열 금지**: validator regex가 주석 안의 클래스명을 실제 selector로 착각해 그 다음 CSS 블록을 해당 사이즈로 잘못 매칭할 수 있음

---

## 컴포넌트 생성 프로세스

### 0단계: 사전 읽기

새 컴포넌트를 만들기 전에 반드시 읽을 파일:
- `src/components/Button/Button.tsx` — 레퍼런스 meta 구조
- `src/components/Button/Button.css` — 레퍼런스 CSS 패턴
- `src/components/meta.ts` — ComponentMeta 타입
- 필요한 토큰 파일 (`src/tokens/` 중 관련된 것)

### 1단계: 설계

```
1. [ ] 컴포넌트의 intent 정의 — "이 컴포넌트가 왜 필요한가?"
2. [ ] axes/variants 결정 — 어떤 축으로 변형되는가?
3. [ ] 공통 패턴 확인 — weak-neutral, 아이콘 입력 등 적용 대상인가?
       → 적용 대상이면 "공통 패턴" 섹션의 스펙을 그대로 따른다
4. [ ] cross-component 영향 확인 — 새 variant/prop이 기존 컴포넌트에도 필요한가?
       → 필요하면 기존 컴포넌트에도 동시 반영 (예: weak-neutral → Button + IconButton)
5. [ ] meta.tokens 매핑 — variant별로 palette vs 비-palette 분류 (의사결정 트리 #3)
6. [ ] meta.sizes 수치 확정 — minHeight, minWidth, padding, radius, typography
       → 이 수치가 CSS의 유일한 source of truth
       → 정사각형 컴포넌트는 size(단일값) + iconSize 사용 가능
7. [ ] meta.motion 정의 — 인터랙티브 요소면 press/release 필수
8. [ ] meta.constraints 작성 — 이 컴포넌트의 사용 제약
9. [ ] meta.accessibility 작성 — role, keyboard, aria, focusVisible
```

### 2단계: 구현

```
8.  [ ] src/components/{Name}/{Name}.tsx 생성
        → meta 먼저 작성 → 컴포넌트 함수 구현
9.  [ ] src/components/{Name}/{Name}.css 생성
        → meta.sizes 수치를 var() 참조로 그대로 옮긴다
        → CSS 코멘트에 typography role 명시 (예: /* body.sm.medium */)
        → 하드코딩 금지
10. [ ] src/components/{Name}/index.ts 생성
11. [ ] src/components/index.ts에 export + ALL_COMPONENT_META 추가
12. [ ] src/docs/App.tsx에 import + ComponentPreview 케이스 추가
```

### 3단계: 검증

```
14. [ ] pnpm validate:meta — meta ↔ CSS 정합성 자동 확인
        ⚠ 현재 minWidth/minHeight/padding/typography만 검증됨
        → 정사각형 size 형식은 수동 확인 필요
15. [ ] disabled 패턴 — ::after + interaction.disabled 오버레이인가?
16. [ ] hover 패턴 — palette이면 직접 background, 비-palette이면 ::after?
17. [ ] 모션 패턴 — press/release 비대칭 모션이 있는가?
18. [ ] 아이콘 입력 — icon(ReactNode) + src(URL) 둘 다 동작하는가?
19. [ ] 접근성 — focus-visible, aria-*, prefers-reduced-motion
20. [ ] pnpm dev → 브라우저에서 실제 렌더링 확인
```

### meta 수정 시 필수 절차

1. meta.sizes 수치 변경 → 해당 CSS도 동일하게 수정
2. `pnpm validate:meta`로 정합성 확인
3. CSS를 먼저 변경한 경우 → 즉시 meta를 맞추고 검증

---

## 빌드 명령어

```bash
pnpm build:tokens    # design-system/semantic/ → src/tokens/ (7 CSS + generated.ts)
pnpm validate:meta   # meta ↔ CSS 정합성 자동 검증
pnpm dev             # 문서 사이트 실행 (localhost:3456)
```

---

## 토큰 카탈로그 (이름 패턴만, 값은 src/tokens/*.css 직접 참조)

### 색상

- **palette**: `--color-{primary|error|success|warning}-{normal|hover|pressed|weak-bg|weak-bg-hover|weak-bg-pressed|weak-text}`
- **label**: `--color-label-{normal|neutral|strong|assistive|disable}`
- **background**: `--color-background-{normal|elevated|alternative}`
- **interaction**: `--color-interaction-{hover|pressed|disabled|hover-inverse|pressed-inverse}`
- **line/fill**: `--color-line-{solid|alternative}`, `--color-fill-{normal|strong|alternative}`
- **static**: `--color-static-{white|black}`
- **status alias**: `--color-status-{error|success|warning}` → palette의 normal을 참조

### 타이포그래피

- size/height: `--font-{role}-size`, `--font-{role}-height`
- 주요 role: `heading.display`, `heading.md`, `heading.sm`, `body.md`, `body.sm`, `caption.md`, `caption.sm`
- sub role: `sub-heading.display`, `sub-body.md` 등 (메인 사이 중간값)
- weight: `--font-weight-{light|regular|medium|semibold|bold}`
- meta에서 표기: `"body.sm.medium"` → CSS: `--font-body-sm-size` + `--font-weight-medium`

### 모션

- duration: `--motion-duration-{instant|fast|normal|expressive|slow|slower}`
- easing: `--motion-easing-{default|decelerate|accelerate|spring}`
- scale: `--motion-scale-{press|press-sm}`
- **비대칭 press 패턴**: press-down(`fast` + `default`) / release(`expressive` + `spring`)
- `prefers-reduced-motion: reduce` 시 자동으로 duration → 0ms, scale → 1

### 스페이싱/라디우스/보더

- spacing: `--spacing-{0|2|4|6|8|10|12|16|24|32|48|64}`
- radius: `--radius-{0|2|4|6|8|10|12|14|16|20|24|full}`
- border: `--border-{none|thin|medium|thick|heavy}`
- elevation: `--elevation-{none|low|medium|high|top|sticky}`

---

## Vite path alias

| alias | 경로 |
|---|---|
| `@dds/components` | `src/components` |
| `@dds/tokens` | `src/tokens` |
