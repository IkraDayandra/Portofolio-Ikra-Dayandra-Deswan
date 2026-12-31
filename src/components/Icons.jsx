// Site icon set, based on the leader line used to annotate technical drawings:
// a square dot marks the source, an arrow points at the target.
// The dot uses the accent; set --dot on a parent to override it (e.g. on accent buttons).
function Icon({ size = 16, className = '', children }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            className={`shrink-0 ${className}`}
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

const Dot = (props) => <rect width="3" height="3" stroke="none" fill="var(--dot, var(--accent))" {...props} />;

const rotation = { right: 0, down: 90, 'up-right': -45 };

export function Leader({ to = 'right', ...props }) {
    return (
        <Icon {...props}>
            <g transform={`rotate(${rotation[to]} 8 8)`}>
                <Dot x="0" y="6.5" />
                <path d="M4.5 8H14M9.75 3.5 14.25 8l-4.5 4.5" />
            </g>
        </Icon>
    );
}

export function Download(props) {
    return (
        <Icon {...props}>
            <path d="M8 1v9.5M4 6.75l4 4 4-4M1 14.25h8.5" />
            <Dot x="12" y="12.75" />
        </Icon>
    );
}

export function Certificate(props) {
    return (
        <Icon {...props}>
            <path d="M8 14.25H2.75V1.75h7l3.5 3.5V8M5.5 6h2.5M5.5 9h4" />
            <Dot x="11" y="11.5" width="4" height="4" />
        </Icon>
    );
}

// Plus that closes into a minus
export function Expand({ open, ...props }) {
    return (
        <Icon {...props}>
            <path d="M2 8h12" />
            <path d="M8 2v12" className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${open ? 'scale-y-0' : ''}`} />
        </Icon>
    );
}

export function Menu({ open, ...props }) {
    return (
        <Icon {...props}>
            {open ? <path d="M3 3l10 10M13 3 3 13" /> : <><path d="M1 5h14M1 11h8" /><Dot x="12" y="9.5" /></>}
        </Icon>
    );
}

// Half-inked disc that turns over with the theme
export function Contrast({ flipped, ...props }) {
    return (
        <Icon {...props} className={`transition-transform duration-500 motion-reduce:transition-none ${flipped ? 'rotate-180' : ''}`}>
            <circle cx="8" cy="8" r="6.25" />
            <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" stroke="none" />
        </Icon>
    );
}
