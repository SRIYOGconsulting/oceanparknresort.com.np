import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Button from "@/components/ui/Button/Button";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { contact } from "@/data/footer";
import { visitTypes } from "@/data/pages";
import { openMail } from "@/lib/mailto";
import "../pages.css";

export default function Booking() {
    useDocumentTitle("Book Online");
    const [sent, setSent] = useState(false);
    const today = new Date().toISOString().slice(0, 10);

    const onSubmit = (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        openMail({
            to: contact.email,
            subject: `Booking request: ${f.get("type")} on ${f.get("date")}`,
            lines: [
                `Name: ${f.get("name")}`,
                `Phone: ${f.get("phone")}`,
                `Email: ${f.get("email")}`,
                `Visit type: ${f.get("type")}`,
                `Date: ${f.get("date")}`,
                `Adults: ${f.get("adults")}`,
                `Children: ${f.get("children")}`,
                "",
                f.get("notes"),
            ],
        });
        setSent(true);
    };

    return (
        <>
            <PageHeader
                title="Book Online"
                text="Tell us when you are coming and we will confirm your booking."
            />

            <section className="section">
                <div className="section__inner">
                    <div className="pg-columns">
                        <ul className="pg-info">
                            <li className="pg-info__item">
                                <span className="pg-info__label">
                                    Opening hours
                                </span>
                                <span>{contact.hours}</span>
                            </li>
                            <li className="pg-info__item">
                                <span className="pg-info__label">
                                    Prefer to call?
                                </span>
                                {contact.phones.map(({ label, href }) => (
                                    <a key={href} href={href}>
                                        {label}
                                    </a>
                                ))}
                            </li>
                            <li className="pg-info__item">
                                <span className="pg-info__label">Prices</span>
                                <Link to="/rates">See the full rates</Link>
                            </li>
                        </ul>

                        <form className="pg-form" onSubmit={onSubmit}>
                            <h2 className="pg-form__title">Booking request</h2>
                            <p className="pg-form__hint">
                                Fields marked * are required. Sending opens your
                                email app with your request filled in.
                            </p>
                            <div className="pg-form__grid">
                                <div className="pg-field">
                                    <label htmlFor="b-name">Name *</label>
                                    <input
                                        id="b-name"
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                    />
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="b-phone">Phone *</label>
                                    <input
                                        id="b-phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        autoComplete="tel"
                                    />
                                </div>
                                <div className="pg-field pg-field--full">
                                    <label htmlFor="b-email">Email</label>
                                    <input
                                        id="b-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                    />
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="b-type">Visit type *</label>
                                    <select
                                        id="b-type"
                                        name="type"
                                        required
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Select one
                                        </option>
                                        {visitTypes.map((t) => (
                                            <option key={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="b-date">Date *</label>
                                    <input
                                        id="b-date"
                                        name="date"
                                        type="date"
                                        min={today}
                                        required
                                    />
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="b-adults">Adults</label>
                                    <input
                                        id="b-adults"
                                        name="adults"
                                        type="number"
                                        min="0"
                                        defaultValue="1"
                                    />
                                </div>
                                <div className="pg-field">
                                    <label htmlFor="b-children">Children</label>
                                    <input
                                        id="b-children"
                                        name="children"
                                        type="number"
                                        min="0"
                                        defaultValue="0"
                                    />
                                </div>
                                <div className="pg-field pg-field--full">
                                    <label htmlFor="b-notes">Notes</label>
                                    <textarea id="b-notes" name="notes" />
                                </div>
                            </div>
                            <Button type="submit">Send Request</Button>
                            {sent && (
                                <p
                                    className="pg-form__hint"
                                    role="status"
                                    style={{ marginTop: "var(--space-2)" }}
                                >
                                    Your email app should now be open. If not,
                                    write to {contact.email}.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
