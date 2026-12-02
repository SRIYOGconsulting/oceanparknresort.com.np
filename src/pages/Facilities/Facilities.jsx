import { Link } from "react-router-dom";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CtaPanel from "@/components/ui/CtaPanel/CtaPanel";
import Button from "@/components/ui/Button/Button";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { facilitySections, conferenceHall, activities } from "@/data/pages";
import "../pages.css";

// Keeps anchor targets clear of the fixed header when linked from the footer
const anchorOffset = {
    scrollMarginTop: "calc(var(--header-height) + var(--space-4))",
};

export default function Facilities() {
    useDocumentTitle("Facilities");

    return (
        <>
            <PageHeader
                title="Facilities"
                text="Everything you need for a full day out, or a night away."
            />

            <section className="section" aria-labelledby="our-facilities">
                <div className="section__inner">
                    <h2
                        id="our-facilities"
                        className="section-header__title"
                        style={{ marginBottom: "var(--space-6)" }}
                    >
                        Our facilities
                    </h2>
                    <div className="pg-features">
                        {facilitySections.map(
                            ({ title, text, image, alt }, i) => (
                                <div
                                    key={title}
                                    id={title
                                        .toLowerCase()
                                        .replace(/\s+/g, "-")}
                                    style={anchorOffset}
                                    className={`pg-split ${
                                        i % 2 ? "pg-split--reverse" : ""
                                    }`}
                                >
                                    <div className="pg-split__media">
                                        <SkeletonImage
                                            src={image}
                                            alt={alt}
                                            width="800"
                                            height="640"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="pg-split__title">
                                            {title}
                                        </h3>
                                        <p className="pg-split__text">{text}</p>
                                    </div>
                                </div>
                            )
                        )}
                    </div>

                    <div
                        id="conference-hall"
                        className="note"
                        style={{ marginTop: "var(--space-6)", ...anchorOffset }}
                    >
                        <p>
                            <strong>Conference hall:</strong> {conferenceHall}
                        </p>
                        <Link to="/contact" className="note__link">
                            Enquire
                        </Link>
                    </div>
                </div>
            </section>

            <section
                className="section section--tint"
                aria-labelledby="what-to-do"
            >
                <div className="section__inner">
                    <div className="section-header">
                        <h2 id="what-to-do" className="section-header__title">
                            What can you do?
                        </h2>
                    </div>
                    <ol className="pg-tiles">
                        {activities.map(({ title, text }, i) => (
                            <li key={title} className="pg-tile">
                                <span className="pg-tile__num">{i + 1}</span>
                                <h3 className="pg-tile__title">{title}</h3>
                                <p className="pg-tile__text">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <CtaPanel
                title="Ready to visit?"
                text="Check the rates or book your day online."
            >
                <Button to="/booking" variant="light">
                    Book Online
                </Button>
                <Button to="/rates" variant="outline-light">
                    View Rates
                </Button>
            </CtaPanel>
        </>
    );
}
