import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
    useEffect(() => {
        document.title = "Page not found | Ocean Park & Resort";
    }, []);

    return (
        <section className="notfound" aria-labelledby="notfound-title">
            <div className="notfound__inner">
                <p className="notfound__code" aria-hidden="true">
                    404
                </p>
                <h1 id="notfound-title" className="notfound__title">
                    Page not found
                </h1>
                <Link to="/" className="btn btn--light">
                    Go Back Home
                </Link>
            </div>
        </section>
    );
}
