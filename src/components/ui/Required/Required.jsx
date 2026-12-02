/** Red asterisk for required form fields. Hidden from screen readers: the input itself is `required`. */
export default function Required() {
    return (
        <span className="pg-req" aria-hidden="true">
            *
        </span>
    );
}
