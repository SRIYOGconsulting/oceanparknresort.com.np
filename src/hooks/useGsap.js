import { useLayoutEffect } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Runs GSAP setup inside a matchMedia context scoped to `ref`.
 *  - skipped entirely for prefers-reduced-motion
 *  - `desktop` is true from 1024px up and re-runs when the breakpoint changes
 *  - `track(x)` registers SplitText instances so they are reverted on cleanup
 *  - return a function from `setup` for any extra cleanup
 */
export default function useGsap(ref, setup) {
    useLayoutEffect(() => {
        const root = ref.current;
        if (!root) return undefined;

        const q = gsap.utils.selector(root);
        const mm = gsap.matchMedia();

        mm.add(
            {
                motion: "(prefers-reduced-motion: no-preference)",
                desktop: "(min-width: 1024px)",
            },
            (ctx) => {
                const { motion, desktop } = ctx.conditions;
                if (!motion) return undefined;

                const tracked = [];
                const track = (instance) => {
                    tracked.push(instance);
                    return instance;
                };
                const extra = setup({ root, q, desktop, track });

                return () => {
                    tracked.forEach((t) => t.revert?.());
                    if (typeof extra === "function") extra();
                };
            }
        );

        return () => mm.revert();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
