import { gmailUrl, mailtoUrl } from "@/lib/mailto";

// Keeps a normal mailto: href (works on phones, and for copy/right-click),
// but on desktop opens a Gmail compose window in a new tab instead.
export default function EmailLink({ to, subject, body, children, ...rest }) {
    const isMobile = () =>
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const onClick = (e) => {
        if (isMobile()) return; // let mailto: open the phone's mail app
        e.preventDefault();
        window.open(
            gmailUrl({ to, subject, body }),
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <a href={mailtoUrl({ to, subject, body })} onClick={onClick} {...rest}>
            {children ?? to}
        </a>
    );
}
