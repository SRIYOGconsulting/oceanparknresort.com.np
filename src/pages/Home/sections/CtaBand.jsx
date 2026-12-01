import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import useGsap from "@/hooks/useGsap";
import { gsap, SplitText } from "@/lib/gsap";
import "./CtaBand.css";

export default function CtaBand() {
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
        <section className="cta" aria-labelledby="cta-title" ref={ref}>
            <div className="section__inner cta__inner">
                <h2 id="cta-title" className="cta__title">
                    Plan your visit
                </h2>
                <p className="cta__text">
                    Open every day from 10 AM to 7 PM, all year round.
                </p>
                <div className="cta__actions">
                    <Button to="/booking" variant="light">
                        Book Online
                    </Button>
                    <Button href="tel:+97721523832" variant="outline-light">
                        Call 977-21-523832
                    </Button>
                </div>
            </div>
        </section>
    );
}
