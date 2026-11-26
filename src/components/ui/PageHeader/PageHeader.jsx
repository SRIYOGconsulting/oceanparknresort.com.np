import { Link } from "react-router-dom";
import "./PageHeader.css";

export default function PageHeader({ title, text }) {
    return (
        <section className="page-header">
            <div className="page-header__inner">
                <nav className="page-header__crumbs" aria-label="Breadcrumb">
                    <Link to="/">Home</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{title}</span>
                </nav>
                <h1 className="page-header__title">{title}</h1>
                {text && <p className="page-header__text">{text}</p>}
            </div>
        </section>
    );
}
