import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CtaPanel from "@/components/ui/CtaPanel/CtaPanel";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { aboutPage } from "@/data/pages";
import { attractions } from "@/data/home";
import "../pages.css";
import { CalendarIcon, ClockIcon, PoolIcon } from "@/components/ui/Icons/Icons";

const stats = [
    { value: "365", label: "Days open a year" },
    { value: "10 AM – 7 PM", label: "Daily opening hours" },
    { value: "80 × 50 ft", label: "International standard pool" },
];

export default function About() {
    useDocumentTitle("About Us");

    return (
        <>
            <PageHeader
                title="About Us"
                text="A water park and resort in Itahari, built for a day of fun away from the city."
            />

            <section className="section">
                <div className="section__inner">
                    <div className="pg-split">
                        <div className="pg-split__media">
                            <SkeletonImage
                                src={aboutPage.image}
                                alt={aboutPage.alt}
                                width="800"
                                height="640"
                            />
                        </div>

                        <div className="pg-split__content">
                            <h2 className="pg-split__title">
                                A break from the city, <br /> close to home
                            </h2>

                            {aboutPage.paragraphs.map((p) => (
                                <p key={p} className="pg-split__text">
                                    {p}
                                </p>
                            ))}

                            <ul className="pg-stats">
                                {stats.map(({ value, label }, index) => (
                                    <li key={label} className="pg-stat">
                                        <span
                                            className="pg-stat__icon"
                                            aria-hidden="true"
                                        >
                                            {index === 0 && <CalendarIcon />}
                                            {index === 1 && <ClockIcon />}
                                            {index === 2 && <PoolIcon />}
                                        </span>

                                        <div className="pg-stat__content">
                                            <strong>{value}</strong>
                                            <span>{label}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="section section--tint"
                aria-labelledby="about-things"
            >
                <div className="section__inner">
                    <div className="section-header">
                        <div>
                            <h2
                                id="about-things"
                                className="section-header__title"
                            >
                                What you will find here
                            </h2>
                            <p className="section-header__desc">
                                Slides, waves, rain and a pool built for real
                                swimming.
                            </p>
                        </div>
                    </div>
                    <ul className="pg-cards pg-cards--five">
                        {attractions.map(({ title, text, image, alt }) => (
                            <li key={title} className="pg-card">
                                <SkeletonImage
                                    src={image}
                                    alt={alt}
                                    width="640"
                                    height="480"
                                    loading="lazy"
                                />
                                <div className="pg-card__content">
                                    <h3 className="pg-card__title">{title}</h3>
                                    <p className="pg-card__text">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <CtaPanel title="Want to know some more about us?">
                <Button to="/contact" variant="light">
                    Contact Us
                </Button>
            </CtaPanel>
        </>
    );
}
