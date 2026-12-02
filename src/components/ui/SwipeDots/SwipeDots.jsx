import "./SwipeDots.css";

/** Dot pager under a swipe strip. Mobile / tablet only (hidden on the pinned desktop layout). */
export default function SwipeDots({ count, index, onSelect, label }) {
    return (
        <div className="swipe-dots" role="group" aria-label={`${label} pager`}>
            {Array.from({ length: count }, (_, i) => (
                <button
                    key={i}
                    type="button"
                    className={`swipe-dots__dot${i === index ? " is-active" : ""}`}
                    aria-label={`Show ${label} ${i + 1} of ${count}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => onSelect(i)}
                />
            ))}
        </div>
    );
}
