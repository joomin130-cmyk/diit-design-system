import { useEffect, useState } from "react";
/**
 * CSS media query에 반응하는 boolean state. SSR 호환.
 *
 * @example
 *   const isMobile = useMediaQuery("(max-width: 767px)");
 *   const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
 *
 * ⚠ 브레이크포인트는 semantic token을 거쳐 전달하는 게 이상적이지만
 * 아직 breakpoint token이 없어서 당분간 직접 문자열을 넘긴다.
 */
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(() => {
        if (typeof window === "undefined")
            return false;
        return window.matchMedia(query).matches;
    });
    useEffect(() => {
        if (typeof window === "undefined")
            return;
        const mql = window.matchMedia(query);
        const handler = (e) => setMatches(e.matches);
        setMatches(mql.matches);
        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, [query]);
    return matches;
}
