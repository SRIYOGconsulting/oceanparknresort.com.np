import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import { CalendarIcon, ClockIcon, PoolIcon } from "@/components/ui/Icons/Icons";
import heroImage from "@/assets/images/hero/hero.jpg";
import useGsap from "@/hooks/useGsap";
import { gsap, SplitText, ScrollTrigger } from "@/lib/gsap";
import "./Hero.css";

const facts = [
    {
        value: "365",
        label: "Days open a year",
        icon: CalendarIcon,
        count: true,
    },
    { value: "10 AM – 7 PM", label: "Daily opening hours", icon: ClockIcon },
    {
        value: "80 × 50 ft",
        label: "International standard pool",
        icon: PoolIcon,
        count: true,
    },
];

export default function Hero() {
    const ref = useRef(null);

    useGsap(ref, ({ root, q, track }) => {
        const title = q(".hero__title")[0];
        const countEls = q("[data-count]");

        // Hide until the split is ready (autoSplit may wait for fonts)
        gsap.set(title, { autoAlpha: 0 });

        // Title: lines slide up out of a mask
        track(
            SplitText.create(title, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit(self) {
                    gsap.set(title, { autoAlpha: 1 });
                    return gsap.from(self.lines, {
                        yPercent: 110,
                        duration: 1.1,
                        delay: 0.2,
                        ease: "power4.out",
                        stagger: 0.14,
                    });
                },
            })
        );

        // Background: slow zoom-out on load, gentle parallax on scroll
        gsap.from(q(".hero__bg"), {
            scale: 1.2,
            duration: 2.4,
            ease: "power2.out",
        });
        gsap.to(q(".hero__bg"), {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(q(".hero__text"), { y: 28, opacity: 0, duration: 0.9 }, 0.6)
            .from(
                q(".hero__actions .btn"),
                {
                    y: 28,
                    opacity: 0,
                    scale: 0.9,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "back.out(1.7)",
                    clearProps: "transform,opacity",
                },
                0.8
            )
            .from(q(".hero__facts"), { y: 70, opacity: 0, duration: 1 }, 0.95)
            .from(
                q(".hero__fact"),
                { y: 16, opacity: 0, duration: 0.7, stagger: 0.12 },
                1.15
            )
            .from(
                q(".hero__fact-icon"),
                {
                    scale: 0,
                    rotate: -90,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "back.out(2)",
                },
                1.2
            );

        // Count-up on the numeric facts
        const originals = countEls.map((el) => el.textContent);
        countEls.forEach((el, i) => {
            const progress = { p: 0 };
            const original = originals[i];
            el.textContent = original.replace(/\d+/g, "0");
            tl.to(
                progress,
                {
                    p: 1,
                    duration: 1.8,
                    ease: "power2.out",
                    onUpdate: () => {
                        el.textContent = original.replace(/\d+/g, (n) =>
                            Math.round(Number(n) * progress.p)
                        );
                    },
                },
                1.2
            );
        });

        return () => {
            countEls.forEach((el, i) => {
                el.textContent = originals[i];
            });
            ScrollTrigger.refresh();
        };
    });

    return (
        <section className="hero" aria-labelledby="hero-title" ref={ref}>
            <img
                className="hero__bg"
                src={heroImage}
                alt=""
                width="1920"
                height="1080"
                fetchpriority="high"
            />
            <div className="hero__overlay" aria-hidden="true" />

            <div className="hero__inner">
                <div className="hero__content">
                    <h1 id="hero-title" className="hero__title">
                        Beautiful memories.
                        <br />
                        Unlimited fun.
                    </h1>

                    <p className="hero__text">
                        Water slides, a wave pool, rain dance, a swimming pool
                        and a restaurant, all in one place in Itahari. Come for
                        a day, or stay the night.
                    </p>

                    <div className="hero__actions">
                        <Button to="/booking" variant="light">
                            Book Online
                        </Button>
                        <Button to="/rates" variant="outline-light">
                            View Rates
                        </Button>
                    </div>
                </div>
            </div>

            <div className="hero__facts-bar">
                <ul className="hero__facts">
                    {facts.map(({ value, label, icon: Icon, count }) => (
                        <li key={label} className="hero__fact">
                            <span
                                className="hero__fact-icon"
                                aria-hidden="true"
                            >
                                <Icon />
                            </span>
                            <div className="hero__fact-text">
                                <strong
                                    className="hero__fact-value"
                                    data-count={count ? "" : undefined}
                                >
                                    {value}
                                </strong>
                                <span className="hero__fact-label">
                                    {label}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
