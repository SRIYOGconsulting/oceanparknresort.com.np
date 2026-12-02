import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import SwipeDots from "@/components/ui/SwipeDots/SwipeDots";
import { attractions } from "@/data/home";
import useGsap from "@/hooks/useGsap";
import useSwipeIndex from "@/hooks/useSwipeIndex";
import { gsap, SplitText } from "@/lib/gsap";
import { splitWords } from "@/lib/animations";
import "./Attractions.css";

export default function Attractions() {
    const ref = useRef(null);
    const trackRef = useRef(null);
    const [active, goTo] = useSwipeIndex(trackRef, ".things__card");

    useGsap(ref, ({ root, q, desktop, track }) => {
        const cards = q(".things__card");

        // Heading words rise in
        track(splitWords(q(".things__title")[0]));

        // Intro text + button fade up
        gsap.from(q(".things__desc, .things__intro .btn"), {
            y: 24,
            opacity: 0,
            duration: 0.8,
            delay: 0.2,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: root, start: "top 80%" },
        });

        // Mobile: native swipe strip, just fade the cards in
        if (!desktop) {
            gsap.from(cards, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                    trigger: q(".things__track")[0],
                    start: "top 85%",
                },
            });
            return undefined;
        }

        // Desktop: pin the section and move the row right -> left
        const row = q(".things__row")[0];
        const distance = () => Math.max(0, row.scrollWidth - window.innerWidth);

        const move = gsap.to(row, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
                trigger: root,
                start: "top top",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
            },
        });

        // Progress bar
        gsap.fromTo(
            q(".things__bar"),
            { scaleX: 0 },
            {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: root,
                    start: "top top",
                    end: () => `+=${distance()}`,
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            }
        );

        // Each card: title letters + text appear as the card slides into view
        cards.forEach((card) => {
            const split = track(
                SplitText.create(card.querySelector(".things__card-title"), {
                    type: "chars",
                })
            );
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: card,
                    containerAnimation: move,
                    start: "left 85%",
                    toggleActions: "play none none reverse",
                },
            });
            tl.from(split.chars, {
                y: 30,
                opacity: 0,
                duration: 0.5,
                stagger: 0.03,
                ease: "power3.out",
            }).fromTo(
                card.querySelector(".things__text"),
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
                0.2
            );
        });

        return undefined;
    });

    return (
        <section
            className="section section--tint things"
            aria-labelledby="attractions-title"
            ref={ref}
        >
            <div className="things__row">
                <div className="things__intro">
                    <h2
                        id="attractions-title"
                        className="section-header__title things__title"
                    >
                        Things to do
                    </h2>
                    <p className="things__desc section-header__desc">
                        Slides, waves, rain and a pool built for real swimming.
                        Pick your favorite or try them all.
                    </p>
                    <Button to="/rates" variant="outline">
                        View Rates
                    </Button>
                </div>

                <div className="things__track" ref={trackRef}>
                    {attractions.map(({ title, text, image, alt }) => (
                        <article key={title} className="things__card">
                            <SkeletonImage
                                className="things__img"
                                src={image}
                                alt={alt}
                                width="640"
                                height="480"
                                loading="lazy"
                            />
                            <div className="things__content">
                                <h3 className="things__card-title">{title}</h3>
                                <p className="things__text">{text}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <SwipeDots
                count={attractions.length}
                index={active}
                onSelect={goTo}
                label="attraction"
            />

            <div className="things__progress" aria-hidden="true">
                <span className="things__bar" />
            </div>
        </section>
    );
}
