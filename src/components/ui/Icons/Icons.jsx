// Small stroke icons (24px grid, inherit colour from `color`).

const base = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false",
};

export function CalendarIcon(props) {
    return (
        <svg {...base} {...props}>
            <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
            <path d="M8 2.5v4M16 2.5v4M3 10h18" />
            <path d="m9 15.5 2 2 4-4" />
        </svg>
    );
}

export function ClockIcon(props) {
    return (
        <svg {...base} {...props}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.2 2" />
        </svg>
    );
}

export function PoolIcon(props) {
    return (
        <svg {...base} {...props}>
            <path d="M8 4.5a2 2 0 0 1 2-2 2 2 0 0 1 2 2V14" />
            <path d="M16 4.5a2 2 0 0 1 2-2 2 2 0 0 1 2 2V14" />
            <path d="M8 7.5h8M8 11h8" />
            <path d="M2 17.5c1.6-1.4 3.2-1.4 4.8 0 c1.6 1.4 3.2 1.4 4.8 0 c1.6-1.4 3.2-1.4 4.8 0 c1.6 1.4 3.2 1.4 4.8 0" />
            <path d="M2 21.5c1.6-1.4 3.2-1.4 4.8 0 c1.6 1.4 3.2 1.4 4.8 0 c1.6-1.4 3.2-1.4 4.8 0 c1.6 1.4 3.2 1.4 4.8 0" />
        </svg>
    );
}

export function ArrowRightIcon(props) {
    return (
        <svg {...base} {...props}>
            <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
    );
}
