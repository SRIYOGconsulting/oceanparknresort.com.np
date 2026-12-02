import "./PageSkeleton.css";

export default function PageSkeleton() {
    return (
        <div role="status" aria-live="polite" aria-busy="true">
            <span className="visually-hidden">Loading page</span>

            <div className="page-skel__header" aria-hidden="true">
                <div className="page-skel__inner">
                    <div className="skeleton skeleton--line page-skel__crumb" />
                    <div className="skeleton page-skel__title" />
                    <div className="skeleton skeleton--line page-skel__text" />
                </div>
            </div>

            <div className="page-skel__body" aria-hidden="true">
                <div className="page-skel__inner">
                    <div className="page-skel__grid">
                        {Array.from({ length: 6 }, (_, i) => (
                            <div
                                key={i}
                                className="skeleton skeleton--block page-skel__card"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
