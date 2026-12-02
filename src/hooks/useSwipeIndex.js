import { useCallback, useEffect, useState } from "react";

/**
 * For a horizontal scroll-snap strip: tells which item is currently at the start
 * of the strip, and gives a function to scroll to an item.
 * The strip element must be `position: relative` (items measure from it).
 */
export default function useSwipeIndex(ref, itemSelector) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        let frame = 0;
        const update = () => {
            frame = 0;
            const items = el.querySelectorAll(itemSelector);
            if (!items.length) return;

            const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
            let best = 0;
            let bestDistance = Infinity;
            items.forEach((item, i) => {
                const distance = Math.abs(
                    item.offsetLeft - pad - el.scrollLeft
                );
                if (distance < bestDistance) {
                    best = i;
                    bestDistance = distance;
                }
            });

            // The last card can never reach the start edge, so catch the end of the strip
            if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
                best = items.length - 1;
            }
            setIndex(best);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        el.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            el.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [ref, itemSelector]);

    const scrollToIndex = useCallback(
        (i) => {
            const el = ref.current;
            const item = el?.querySelectorAll(itemSelector)[i];
            if (!el || !item) return;
            const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
            el.scrollTo({ left: item.offsetLeft - pad, behavior: "smooth" });
        },
        [ref, itemSelector]
    );

    return [index, scrollToIndex];
}
