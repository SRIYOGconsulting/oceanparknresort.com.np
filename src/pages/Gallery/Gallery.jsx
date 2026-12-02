import { useCallback, useEffect, useRef, useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { galleryAll } from "@/data/pages";
import "../pages.css";

function Lightbox({ index, onClose, onStep }) {
    const closeRef = useRef(null);
    const { src, alt, title } = galleryAll[index];

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onStep(1);
            if (e.key === "ArrowLeft") onStep(-1);
        };
        document.addEventListener("keydown", onKey);
        document.documentElement.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.documentElement.style.overflow = "";
        };
    }, [onClose, onStep]);

    return (
        <div
            className="pg-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-lenis-prevent
            onClick={onClose}
        >
            <img className="pg-lightbox__img" src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
            <p className="pg-lightbox__caption">
                {title} ({index + 1} / {galleryAll.length})
            </p>
            <button
                ref={closeRef}
                type="button"
                className="pg-lightbox__btn pg-lightbox__btn--close"
                aria-label="Close"
                onClick={onClose}
            >
                ×
            </button>
            <button
                type="button"
                className="pg-lightbox__btn pg-lightbox__btn--prev"
                aria-label="Previous photo"
                onClick={(e) => {
                    e.stopPropagation();
                    onStep(-1);
                }}
            >
                ‹
            </button>
            <button
                type="button"
                className="pg-lightbox__btn pg-lightbox__btn--next"
                aria-label="Next photo"
                onClick={(e) => {
                    e.stopPropagation();
                    onStep(1);
                }}
            >
                ›
            </button>
        </div>
    );
}

export default function Gallery() {
    useDocumentTitle("Gallery");
    const [active, setActive] = useState(null);
    const lastFocus = useRef(null);

    const close = useCallback(() => {
        setActive(null);
        lastFocus.current?.focus();
    }, []);
    const step = useCallback(
        (dir) => setActive((i) => (i + dir + galleryAll.length) % galleryAll.length),
        []
    );

    return (
        <>
            <PageHeader
                title="Gallery"
                text="A look at the pools, slides and grounds. Tap a photo to see it larger."
            />

            <section className="section" aria-label="Photos">
                <div className="section__inner">
                    <ul className="pg-gallery">
                        {galleryAll.map(({ src, alt, title }, i) => (
                            <li key={src}>
                                <button
                                    type="button"
                                    className="pg-photo"
                                    aria-label={`Open photo: ${title}`}
                                    onClick={(e) => {
                                        lastFocus.current = e.currentTarget;
                                        setActive(i);
                                    }}
                                >
                                    <SkeletonImage
                                        src={src}
                                        alt={alt}
                                        width="640"
                                        height="480"
                                        loading="lazy"
                                    />
                                    <span className="pg-photo__label">{title}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {active !== null && <Lightbox index={active} onClose={close} onStep={step} />}
        </>
    );
}
