import { useRef } from "react";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import { about } from "@/data/home";
import useGsap from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";
import { splitWords } from "@/lib/animations";

export default function About() {
    const ref = useRef(null);

    useGsap(ref, ({ q, track }) => {
        const media = q(".about__media")[0];
        const img = q(".about__image")[0];

        // Photo wipes open from the top, then drifts slower than the page
        gsap.fromTo(
            media,
            { clipPath: "inset(0% 0% 100% 0% round 24px)" },
            {
                clipPath: "inset(0% 0% 0% 0% round 24px)",
                duration: 1.3,
                ease: "power4.out",
                scrollTrigger: { trigger: media, start: "top 82%" },
            }
        );
        gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.15 },
            {
                yPercent: 6,
                scale: 1.15,
                ease: "none",
                scrollTrigger: {
                    trigger: media,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            }
        );

        track(splitWords(q(".section-header__title")[0], { start: "top 82%" }));

        gsap.from(q(".about__content p, .about__content .btn"), {
            y: 30,
            opacity: 0,
            duration: 0.9,
            delay: 0.2,
            ease: "power3.out",
            stagger: 0.14,
            clearProps: "transform,opacity",
            scrollTrigger: {
                trigger: q(".about__content")[0],
                start: "top 80%",
            },
        });
    });

    return (
        <section className="section" aria-labelledby="about-title" ref={ref}>
            <div className="section__inner about">
                <div className="about__media">
                    <SkeletonImage
                        className="about__image"
                        src={about.image}
                        alt={about.alt}
                        width="800"
                        height="640"
                        loading="lazy"
                    />
                </div>
                <div className="about__content">
                    <h2 id="about-title" className="section-header__title">
                        A break from the city, close to home
                    </h2>
                    <p>
                        Ocean Park & Resort is a water park in Itahari, Sunsari,
                        set in a large open area with swimming pools, water
                        slides, a wave pool, a rain dance, a restaurant, a gym,
                        a conference hall and comfortable lodging.
                    </p>
                    <p>
                        We created it as an escape from city noise and stress, a
                        place to slide, swim, eat and relax together.
                    </p>
                    <Button to="/about">More About Us</Button>
                </div>
            </div>
        </section>
    );
}
