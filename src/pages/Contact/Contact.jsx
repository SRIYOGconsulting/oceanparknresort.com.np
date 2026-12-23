import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Button from "@/components/ui/Button/Button";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { contact, social } from "@/data/footer";
import { openMail } from "@/lib/mailto";
import EmailLink from "@/components/ui/EmailLink/EmailLink";
import Required from "@/components/ui/Required/Required";
import "../pages.css";
import { Clock10, Mail, MapPin, Phone, UserPlus } from "lucide-react";

export default function Contact() {
    useDocumentTitle("Contact Us");
    const [sent, setSent] = useState(false);
    const [mapLoaded, setMapLoaded] = useState(false);

    const onSubmit = (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        openMail({
            to: contact.email,
            subject: f.get("subject"),
            lines: [
                `Name: ${f.get("name")}`,
                `Email: ${f.get("email")}`,
                "",
                f.get("message"),
            ],
        });
        setSent(true);
    };

    return (
        <>
            <PageHeader
                title="Contact Us"
                text="Questions about rates, lodging or a group visit? Get in touch."
            />

            <section className="section">
                <div className="section__inner">
                    <div className="pg-columns">
                        <ul className="pg-info">
                            <li className="pg-info__item">
                                <p className="pg-info__label"><MapPin /><span>Address</span></p>
                                <span>{contact.address}</span>
                            </li>
                            <li className="pg-info__item">
                                <p className="pg-info__label"><Phone /><span>Phone</span></p>
                                {contact.phones.map(({ label, href }) => (
                                    <a key={href} href={href}>
                                        {label}
                                    </a>
                                ))}
                            </li>
                            <li className="pg-info__item">
                                <p className="pg-info__label"><Mail /><span> Email</span></p>
                                <EmailLink to={contact.email} />
                            </li>
                            <li className="pg-info__item">
                                 <p className="pg-info__label"><Clock10 /><span> Opening hours</span></p>
                                <span>{contact.hours}</span>
                            </li>
                            <li className="pg-info__item">
                                <p className="pg-info__label"><UserPlus /><span> Follow us</span></p>
                                {social.map(({ label, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {label}
                                    </a>
                                ))}
                            </li>
                        </ul>

                        <form className="pg-form" onSubmit={onSubmit}>
                            <h2 className="pg-form__title">Send an email</h2>

                            <div className="pg-form__grid">
                                <div className="pg-field">
                                    <label htmlFor="c-name">
                                        Name <Required />
                                    </label>
                                    <input
                                        id="c-name"
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                    />
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="c-email">
                                        Email <Required />
                                    </label>
                                    <input
                                        id="c-email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                    />
                                </div>
                                <div className="pg-field pg-field--full">
                                    <label htmlFor="c-subject">
                                        Subject <Required />
                                    </label>
                                    <input
                                        id="c-subject"
                                        name="subject"
                                        type="text"
                                        required
                                    />
                                </div>
                                <div className="pg-field pg-field--full">
                                    <label htmlFor="c-message">
                                        Message <Required />
                                    </label>
                                    <textarea
                                        id="c-message"
                                        name="message"
                                        required
                                    />
                                </div>
                            </div>
                            <Button type="submit">Send Email</Button>
                        </form>
                    </div>

                    <div
                        className={`pg-map ${
                            mapLoaded ? "is-loaded" : "skeleton"
                        }`}
                    >
                        <iframe
                            title="Map showing Ocean Park & Resort in Itahari"
                            src="https://www.google.com/maps?q=26.6513,87.2803&z=15&output=embed"
                            loading="lazy"
                            onLoad={() => setMapLoaded(true)}
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
