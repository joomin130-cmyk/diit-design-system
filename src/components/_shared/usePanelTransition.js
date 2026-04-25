import { useEffect, useState } from "react";
export function usePanelTransition({ open, isPositioned, closeDurationMs = 240, }) {
    const [visible, setVisible] = useState(false);
    const [animOpen, setAnimOpen] = useState(false);
    const [closing, setClosing] = useState(false);
    // ── Open/close driver ──
    useEffect(() => {
        if (open) {
            setClosing(false);
            setVisible(true);
            // animOpen은 아래 positioning effect에서 isPositioned 확인 후 플립
        }
        else if (visible) {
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
