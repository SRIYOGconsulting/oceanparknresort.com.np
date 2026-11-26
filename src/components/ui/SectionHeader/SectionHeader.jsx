export default function SectionHeader({ id, title, text, children }) {
    return (
        <div className="section-header">
            <div className="section-header__text">
                <h2 id={id} className="section-header__title">
                    {title}
                </h2>
                {text && <p className="section-header__desc">{text}</p>}
            </div>
            {children}
        </div>
    );
}
