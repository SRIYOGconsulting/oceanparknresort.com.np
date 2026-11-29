// There is no backend yet, so forms open the visitor's email app
// with everything filled in. Swap this for an API call later.
//
// On desktop we open a Gmail compose window in a new tab, because a plain
// mailto: link does nothing for people with no mail app set up. On phones
// we keep mailto:, which opens the mail app already installed.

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
