import { useRef } from "react";
import useGsap from "@/hooks/useGsap";
import { gsap, SplitText } from "@/lib/gsap";
import "./CtaPanel.css";

export default function CtaPanel({ title, text, from = "tint", children }) {
    const ref = useRef(null);

    useGsap(ref, ({ root, q, track }) => {
        // Title: letters wave in
        track(
            SplitText.create(q(".cta__title")[0], {
                type: "words,chars",
                autoSplit: true,
                onSplit(self) {
                    return gsap.from(self.chars, {
                        yPercent: 100,
                        opacity: 0,
                        duration: 0.8,
                        ease: "back.out(2)",
                        stagger: 0.04,
                        scrollTrigger: { trigger: root, start: "top 65%" },
                    });
                },
            })
        );

        gsap.from(q(".cta__text, .cta__actions .btn"), {
            y: 28,
            opacity: 0,
            duration: 0.9,
            delay: 0.35,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: root, start: "top 65%" },
        });
    });

    return (
        <section
            className={`cta cta--from-${from}`}
            aria-labelledby="cta-title"
            ref={ref}
        >
            <div className="section__inner cta__inner">
                <h2 id="cta-title" className="cta__title">
                    {title}
                </h2>
                {text && <p className="cta__text">{text}</p>}
                <div className="cta__actions">{children}</div>
            </div>
        </section>
    );
}
