import { useRef } from "react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { facilities } from "@/data/home";
import useGsap from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";
import { revealCards } from "@/lib/animations";

export default function Facilities() {
    const ref = useRef(null);

    useGsap(ref, ({ q }) => {
        revealCards(q(".card"));

        gsap.from(q(".note"), {
            y: 30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: q(".note")[0], start: "top 92%" },
        });
    });

    return (
        <section
            className="section"
            aria-labelledby="facilities-title"
            ref={ref}
        >
            <div className="section__inner">
                <SectionHeader
                    id="facilities-title"
                    title="Stay, dine and train"
                    text="Make a full day of it, or stay the night."
                >
                    <Button to="/facilities" variant="outline">
                        All Facilities
                    </Button>
                </SectionHeader>

                <ul className="cards cards--facilities">
                    {facilities.map(({ title, text, image, alt }) => (
                        <li key={title} className="card card--outlined">
                            <SkeletonImage
                                className="card__image"
                                src={image}
                                alt={alt}
                                width="640"
                                height="480"
                                loading="lazy"
                            />
                            <div className="card__body">
                                <h3 className="card__title">{title}</h3>
                                <p className="card__text">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="note">
                    <p>
                        <strong>Conference hall:</strong> Air-conditioned, 50
                        seats, with a projector and audio-visual equipment.
                    </p>
                    <Link to="/contact" className="note__link">
                        Enquire
                    </Link>
                </div>
            </div>
        </section>
    );
}
