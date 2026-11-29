import { Link } from "react-router-dom";
import logo from "@/assets/images/brand/logo.png";
import { exploreLinks, facilityLinks, contact, social } from "@/data/footer";
import EmailLink from "@/components/ui/EmailLink/EmailLink";
import { Facebook, YouTube } from "./SocialIcons";
import "./Footer.css";

const socialIcons = { Facebook, YouTube };

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__grid">
                    {/* Brand */}
                    <div className="footer__brand">
                        <Link to="/" aria-label="Ocean Park & Resort, home">
                            <img
                                className="footer__logo"
                                src={logo}
                                alt="Ocean Park & Resort"
                                height="48"
                            />
                        </Link>
                        <p className="footer__intro">
                            A water park and resort in Itahari, Sunsari, with
                            pools, slides, a restaurant, a gym, a conference
                            hall and comfortable lodging.
                        </p>
                        <ul
                            className="footer__social"
                            aria-label="Social media"
                        >
                            {social.map(({ label, href }) => {
                                const Icon = socialIcons[label];
                                return (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${label} (opens in a new tab)`}
                                            title={label}
                                        >
                                            {Icon ? <Icon /> : label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Explore */}
                    <nav
                        className="footer__col"
                        aria-labelledby="footer-explore"
                    >
                        <h2 id="footer-explore" className="footer__heading">
                            Explore
                        </h2>
                        <ul className="footer__list">
                            {exploreLinks.map(({ to, label }) => (
                                <li key={to}>
                                    <Link to={to}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Facilities */}
                    <div className="footer__col">
                        <h2 className="footer__heading">Facilities</h2>
                        <ul className="footer__list">
                            {facilityLinks.map(({ label, to }) => (
                                <li key={label}>
                                    <Link to={to}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer__col">
                        <h2 className="footer__heading">Contact</h2>
                        <address className="footer__address">
                            <p>{contact.address}</p>
                            <ul className="footer__list">
                                {contact.phones.map(({ label, href }) => (
                                    <li key={href}>
                                        <a href={href}>{label}</a>
                                    </li>
                                ))}
                                <li>
                                    <EmailLink to={contact.email} />
                                </li>
                            </ul>
                            <p>{contact.hours}</p>
                        </address>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>© {year} Ocean Park & Resort. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
