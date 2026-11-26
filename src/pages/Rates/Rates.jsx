import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CtaPanel from "@/components/ui/CtaPanel/CtaPanel";
import Button from "@/components/ui/Button/Button";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { rateGroups, lodgingRates } from "@/data/pages";
import "../pages.css";

const nrs = (n) => `NRs ${n.toLocaleString("en-US")}`;

export default function Rates() {
    useDocumentTitle("Rates");

    return (
        <>
            <PageHeader
                title="Rates"
                text="Simple pricing for the park, the pool, the gym and a night's stay."
            />

            <section className="section">
                <div className="section__inner">
                    <div className="pg-rates">
                        {rateGroups.map(({ title, rows }) => (
                            <section
                                key={title}
                                className="pg-rate"
                                aria-label={title}
                            >
                                <h2 className="pg-rate__title">{title}</h2>
                                <dl className="pg-rate__list">
                                    {rows.map(([label, price]) => (
                                        <div
                                            key={label}
                                            className="pg-rate__row"
                                        >
                                            <dt>{label}</dt>
                                            <dd>{nrs(price)}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        ))}
                    </div>

                    <section
                        className="pg-lodging"
                        aria-labelledby="lodging-rates"
                    >
                        <h2 id="lodging-rates" className="pg-lodging__title">
                            Lodging, per night
                        </h2>
                        <p className="pg-lodging__sub">
                            Tariff for guests from SAARC countries and others.
                        </p>
                        <div className="pg-table-wrap">
                            <table className="pg-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Room</th>
                                        <th scope="col">SAARC countries</th>
                                        <th scope="col">Others</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lodgingRates.rows.map(
                                        ([room, saarc, other]) => (
                                            <tr key={room}>
                                                <th scope="row">{room}</th>
                                                <td>{saarc}</td>
                                                <td>{other}</td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <ul className="pg-included">
                            {lodgingRates.included.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <p className="pg-fineprint">
                        Prices are in Nepalese rupees. Please call us to confirm
                        current rates.
                    </p>
                </div>
            </section>

            <CtaPanel
                title="Ready to visit?"
                text="Book your day online, we will do the rest."
            >
                <Button to="/booking" variant="light">
                    Book Online
                </Button>
            </CtaPanel>
        </>
    );
}
