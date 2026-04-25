import { useEffect, useState } from "react";

/**
 * Floating UI 기반 드롭다운 패널(Menu, DatePicker 등)의 open/close 애니메이션
 * 상태 머신. 공용 훅.
 *
 * 핵심 계약:
 *   "패널의 --open 클래스는 Floating UI가 요소를 측정·배치한 이후에만 붙는다."
 *
 * 왜 필요한가?
 *   Floating UI의 useFloating은 floating element가 DOM에 마운트된 이후에만
 *   위치를 계산한다. 그래서 naive한 구현에서는 첫 open 시 다음 일이 벌어진다:
 *     1. open=true → 패널이 렌더됨 (transform: translate(0px, 0px) — 초기값)
 *     2. 동시에 --open 클래스가 붙어 scale(0.75→1) transition 시작
 *     3. 다음 프레임에 Floating UI가 실제 좌표 측정 → translate(X, Y)로 업데이트
 *     4. CSS transition이 transform 속성 전체를 보간하면서 translate(0,0)→(X,Y)도
 *        함께 애니메이션되어 → 패널이 화면 좌측 상단에서 날아오는 것처럼 보임
 *
 *   두 번째 open이 자연스러웠던 이유는 Floating UI가 이미 refs를 캐싱하고 있어
 *   첫 렌더부터 올바른 translate가 적용됐기 때문. 본 훅은 첫 open도 똑같이
 *   "위치가 확정된 시점"부터 애니메이션이 시작되도록 게이트를 건다.
 *
 * 사용법:
 *   const floating = useFloating({ open, ... });
 *   const { visible, open: animOpen, closing } = usePanelTransition({
 *     open,
 *     isPositioned: floating.context.isPositioned, // 또는 floating.isPositioned
 *   });
 *   if (!visible) return null;
 *   <div className={["panel", animOpen && "panel--open", closing && "panel--closing"]...}>
 *
 * CSS / 렌더 요구사항:
 *   - scale은 JS에서 transform에 직접 조립할 것:
 *       transform: `${floatingStyles.transform || ''} scale(${scaleVal})`
 *     CSS 'scale' 개별 속성은 translate와의 합성 순서 때문에 translate 값
 *     자체가 스케일되어 top-left가 이동하는 문제가 있다. transform 안에 쓰면
 *     오른쪽부터 적용돼서 로컬 (0,0)이 항상 (X, Y)로 유지됨.
 *   - CSS transition 대상은 'opacity'와 'transform' (scale 아님)
 *   - close transition duration은 closeDurationMs와 일치시킬 것
 */
export interface UsePanelTransitionArgs {
  /** 외부에서 제어되는 open 플래그 */
  open: boolean;
  /** Floating UI의 isPositioned. middleware 측정이 완료되면 true */
  isPositioned: boolean;
  /** close 애니메이션 duration (ms). CSS transition-duration과 일치해야 한다. 기본 240 (duration.expressive) */
  closeDurationMs?: number;
}

export interface PanelTransitionState {
  /** 패널을 DOM에 렌더할지 */
  visible: boolean;
  /** --open 클래스를 붙일지 (scale 1, opacity 1로 transition) */
  open: boolean;
  /** --closing 클래스를 붙일지 (scale 0.75, opacity 0로 transition) */
  closing: boolean;
}

export function usePanelTransition({
  open,
  isPositioned,
  closeDurationMs = 240,
}: UsePanelTransitionArgs): PanelTransitionState {
  const [visible, setVisible] = useState(false);
  const [animOpen, setAnimOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  // ── Open/close driver ──
  useEffect(() => {
    if (open) {
      setClosing(false);
      setVisible(true);
      // animOpen은 아래 positioning effect에서 isPositioned 확인 후 플립
    } else if (visible) {
      setAnimOpen(false);
      setClosing(true);
      const t = setTimeout(() => {
        setClosing(false);
        setVisible(false);
      }, closeDurationMs);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- visible는 의도적으로 stale
  }, [open, closeDurationMs]);

  // ── 위치 측정 완료 후 --open 플립 ──
  useEffect(() => {
    if (open && visible && isPositioned && !animOpen && !closing) {
      setAnimOpen(true);
    }
  }, [open, visible, isPositioned, animOpen, closing]);

  return { visible, open: animOpen, closing };
}
