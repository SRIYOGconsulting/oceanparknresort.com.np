import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import waterVideo from "@/assets/videos/water.mp4";
import waterPoster from "@/assets/images/backgrounds/water-poster.jpg";
import useGsap from "@/hooks/useGsap";
import { gsap, SplitText } from "@/lib/gsap";
import "./CtaBand.css";

export default function CtaBand() {
    const ref = useRef(null);

    useGsap(ref, ({ root, q, track }) => {
        // Water video drifts slower than the page
        gsap.fromTo(
            q(".cta__video"),
            { yPercent: -8 },
            {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                    trigger: root,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            }
        );

        // Wave edge slides endlessly
        gsap.to(q(".cta__wave--front svg"), {
            xPercent: -50,
            duration: 14,
            ease: "none",
            repeat: -1,
        });
        gsap.to(q(".cta__wave--back svg"), {
            xPercent: -50,
            duration: 22,
            ease: "none",
            repeat: -1,
        });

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
            <video
                className="cta__video"
                src={waterVideo}
                poster={waterPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex={-1}
            />
            <div className="cta__overlay" aria-hidden="true" />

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
