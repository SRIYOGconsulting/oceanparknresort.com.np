const isMobile = () =>
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export function gmailUrl({ to, subject = "", body = "" }) {
    const params = new URLSearchParams({ view: "cm", fs: "1", to });
    if (subject) params.set("su", subject);
    if (body) params.set("body", body);
    return `https://mail.google.com/mail/?${params.toString()}`;
}

export function mailtoUrl({ to, subject = "", body = "" }) {
    const query = [];
    if (subject) query.push(`subject=${encodeURIComponent(subject)}`);
    if (body) query.push(`body=${encodeURIComponent(body)}`);
    return `mailto:${to}${query.length ? `?${query.join("&")}` : ""}`;
}

export function openMail({ to, subject, lines = [] }) {
    const body = lines.filter((l) => l !== undefined && l !== null).join("\n");
    if (isMobile()) {
        window.location.href = mailtoUrl({ to, subject, body });
        return;
    }
    window.open(
        gmailUrl({ to, subject, body }),
        "_blank",
        "noopener,noreferrer"
    );
}
