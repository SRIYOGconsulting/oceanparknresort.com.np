import { gmailUrl, mailtoUrl } from "@/lib/mailto";

export default function EmailLink({ to, subject, body, children, ...rest }) {
    const isMobile = () =>
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const onClick = (e) => {
        if (isMobile()) return;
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
