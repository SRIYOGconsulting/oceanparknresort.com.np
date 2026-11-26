import { Link } from "react-router-dom";
import "./Button.css";

/**
 * <Button to="/booking">      router link
 * <Button href="tel:...">     plain anchor
 * <Button onClick={...}>      real <button>
 * type="submit" works for forms.
 * variant: primary | light | outline | outline-light
 *
 * The hover effect is pure CSS: water rises through the button.
 */
export default function Button({
    to,
    href,
    variant = "primary",
    className = "",
    children,
    ...rest
}) {
    const classes = ["btn", variant !== "primary" && `btn--${variant}`, className]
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
