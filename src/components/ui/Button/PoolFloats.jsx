// Small pool toys that live inside the buttons.
// Decorative only: the wrapper in Button.jsx is aria-hidden.

const Ring = (
    <svg viewBox="0 0 32 32" focusable="false">
        <circle
            cx="16"
            cy="16"
            r="11"
            fill="none"
            stroke="#fff"
            strokeWidth="8"
        />
        <circle
            cx="16"
            cy="16"
            r="11"
            fill="none"
            stroke="#ef4444"
            strokeWidth="8"
            strokeDasharray="11.52 11.52"
        />
        <circle cx="16" cy="16" r="15" fill="none" stroke="rgba(0,33,87,.28)" />
        <circle cx="16" cy="16" r="7" fill="none" stroke="rgba(0,33,87,.28)" />
    </svg>
);

const Duck = (
    <svg viewBox="0 0 32 32" focusable="false">
        <path d="M6 18 1.5 14.5c3.2-.9 5.6.1 7 2.5z" fill="#ffc21a" />
        <ellipse cx="15" cy="21" rx="10" ry="7" fill="#ffd43b" />
        <circle cx="21" cy="11" r="6" fill="#ffd43b" />
        <path
            d="M25.5 10.5c3-.2 5.3.6 5.5 2.2-2 1.4-4.2 1.6-6.2 1z"
            fill="#ff8a1f"
        />
        <circle cx="22.5" cy="9.5" r="1.2" fill="#002157" />
        <path
            d="M10 20.5c3.5 3.5 8 3.2 10.5-.5"
            fill="none"
            stroke="#f0aa00"
            strokeWidth="1.6"
            strokeLinecap="round"
        />
    </svg>
);

const Ball = (
    <svg viewBox="0 0 32 32" focusable="false">
        <circle cx="16" cy="16" r="13" fill="#fff" />
        <path d="M16 16V3a13 13 0 0 1 11.26 6.500z" fill="#ef4444" />
        <path d="M16 16 27.26 9.5a13 13 0 0 1 0 13z" fill="#ffd43b" />
        <path d="M16 16 27.26 22.5A13 13 0 0 1 16 29z" fill="#fff" />
        <path d="M16 16V29a13 13 0 0 1-11.26-6.500z" fill="#0095d9" />
        <path d="M16 16 4.74 22.5a13 13 0 0 1 0-13z" fill="#fff" />
        <path d="M16 16 4.74 9.5A13 13 0 0 1 16 3z" fill="#ffd43b" />
        <circle cx="16" cy="16" r="2.6" fill="#fff" />
        <circle cx="16" cy="16" r="13" fill="none" stroke="rgba(0,33,87,.28)" />
    </svg>
);

export const FLOATS = { ring: Ring, duck: Duck, ball: Ball };
