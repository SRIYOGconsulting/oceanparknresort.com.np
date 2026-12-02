import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import SwipeDots from "@/components/ui/SwipeDots/SwipeDots";
import { galleryPreview } from "@/data/home";
import useGsap from "@/hooks/useGsap";
import useSwipeIndex from "@/hooks/useSwipeIndex";
import { gsap, SplitText } from "@/lib/gsap";
import { splitWords } from "@/lib/animations";
import "./GalleryPreview.css";

export default function GalleryPreview() {
    const ref = useRef(null);
    const trackRef = useRef(null);
    const [active, goTo] = useSwipeIndex(trackRef, ".look__card");

    useGsap(ref, ({ root, q, desktop, track }) => {
        const cards = q(".look__card");

        // Heading words rise in
        track(splitWords(q(".look__title")[0]));

        // Intro text + button fade up
        gsap.from(q(".look__desc, .look__intro .btn"), {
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
                    trigger: q(".look__track")[0],
                    start: "top 85%",
                },
            });
            return undefined;
        }

        // Desktop: pin the section and move the row right -> left
        const row = q(".look__row")[0];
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
            q(".look__bar"),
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

        // Each card: caption letters appear as the card slides into view
        cards.forEach((card) => {
            const split = track(
                SplitText.create(card.querySelector(".look__card-title"), {
                    type: "chars",
                })
            );
            gsap.from(split.chars, {
                y: 30,
                opacity: 0,
                duration: 0.5,
                stagger: 0.03,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    containerAnimation: move,
                    start: "left 85%",
                    toggleActions: "play none none reverse",
                },
            });
        });

        return undefined;
    });

    return (
        <section
            className="section section--tint look"
            aria-labelledby="gallery-title"
            ref={ref}
        >
            <div className="look__row">
                <div className="look__intro">
                    <h2
                        id="gallery-title"
                        className="section-header__title look__title"
                    >
                        A look around
                    </h2>
                    <p className="look__desc section-header__desc">
                        Moments from the pools, slides and grounds.
                    </p>
                    <Button to="/gallery" variant="outline">
                        View Full Gallery
                    </Button>
                </div>

                <div className="look__track" ref={trackRef}>
                    {galleryPreview.map(({ src, alt, title }) => (
                        <figure key={src} className="look__card">
                            <SkeletonImage
                                className="look__img"
                                src={src}
                                alt={alt}
                                width="640"
                                height="480"
                                loading="lazy"
                            />
                            <figcaption className="look__content">
                                <span className="look__card-title">{title}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <SwipeDots
                count={galleryPreview.length}
                index={active}
                onSelect={goTo}
                label="photo"
            />

            <div className="look__progress" aria-hidden="true">
                <span className="look__bar" />
            </div>
        </section>
    );
}
