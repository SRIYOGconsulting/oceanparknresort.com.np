import { useLayoutEffect } from "react";
import { gsap } from "@/lib/gsap";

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
    }, []);
}
