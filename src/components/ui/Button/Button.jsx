import { Link } from "react-router-dom";
import "./Button.css";

export default function Button({
    to,
    href,
    variant = "primary",
    className = "",
    children,
    ...rest
}) {
    const classes = [
        "btn",
        variant !== "primary" && `btn--${variant}`,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const content = (
        <>
            <span className="btn__water" aria-hidden="true" />
            <span className="btn__label">{children}</span>
        </>
    );

    if (to) {
        return (
            <Link to={to} className={classes} {...rest}>
                {content}
            </Link>
        );
    }
    if (href) {
        return (
            <a href={href} className={classes} {...rest}>
                {content}
            </a>
        );
    }
    return (
        <button type="button" className={classes} {...rest}>
            {content}
        </button>
    );
}
