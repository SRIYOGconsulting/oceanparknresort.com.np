// There is no backend yet, so forms open the visitor's email app
// with everything filled in. Swap this for an API call later.
export function openMail({ to, subject, lines }) {
    const body = lines.filter(Boolean).join("\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(
        subject
    )}&body=${encodeURIComponent(body)}`;
}
