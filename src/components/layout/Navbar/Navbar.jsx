import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/images/brand/logo.png";
import "./Navbar.css";
import Button from "@/components/ui/Button/Button";
import { CalendarIcon } from "@/components/ui/Icons/Icons";

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/facilities", label: "Facilities" },
    { to: "/rates", label: "Rates" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    // Transparent only on the home page, at the top, with the menu closed
    const transparent = isHome && !scrolled && !open;

    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    return (
        <header
            className={`navbar ${transparent ? "navbar--transparent" : ""} ${
                scrolled ? "navbar--scrolled" : ""
            }`}
        >
            <div className="navbar__inner">
                {/* Section 1: Logo */}
                <div className="navbar__left">
                    <Link
                        to="/"
                        className="navbar__logo"
                        aria-label="Ocean Park & Resort, home"
                    >
                        <img src={logo} alt="Ocean Park & Resort" height="48" />
                    </Link>
                </div>

                {/* Section 2: Links */}
                <nav
                    id="main-menu"
                    className={`navbar__center ${open ? "is-open" : ""}`}
                    aria-label="Main"
                >
                    <ul className="navbar__list">
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    end={to === "/"}
                                    className={({ isActive }) =>
                                        `navbar__link ${
                                            isActive ? "is-active" : ""
                                        }`
                                    }
                                >
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Button
                        to="/booking"
                        variant="primary"
                        className="navbar__cta navbar__cta--mobile"
                    >
                        <CalendarIcon width={20} height={20} />
                        Book Online
                    </Button>
                </nav>

                {/* Section 3: Button (desktop) + toggle (mobile) */}
                <div className="navbar__right">
                    <Button
                        to="/booking"
                        variant={transparent ? "light" : "primary"}
                        className="navbar__cta navbar__cta--desktop"
                    >
                        <CalendarIcon width={20} height={20} />
                        Book Online
                    </Button>
                    <button
                        className="navbar__toggle"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="main-menu"
                        onClick={() => setOpen((v) => !v)}
                    >
                        <span className="navbar__bars" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </header>
    );
}
