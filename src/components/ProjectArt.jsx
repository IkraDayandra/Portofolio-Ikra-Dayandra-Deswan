// Abstract interface sketches, keyed by project id. Hover comes from the card's `group`.
const move = 'motion-safe:transition-transform motion-safe:duration-500 [transform-box:fill-box]';
const panel = 'fill-raised stroke-stroke';

const art = {
    // Attendance dashboard: bars and a line chart
    1: (
        <>
            {[0, 1, 2].map((i) => (
                <g key={i}>
                    <rect x={40 + i * 138} y="30" width="124" height="52" rx="8" className={panel} />
                    <rect x={54 + i * 138} y="44" width="44" height="6" rx="3" className="fill-stroke" />
                    <rect x={54 + i * 138} y="60" width="72" height="10" rx="5" className="fill-fg/70" />
                </g>
            ))}
            <rect x="40" y="96" width="400" height="174" rx="10" className={panel} />
            {[60, 92, 48, 110, 76, 126, 88, 104].map((h, i) => (
                <rect key={i} x={66 + i * 46} y={250 - h} width="22" height={h} rx="4" className={`fill-accent/30 origin-bottom ${move} group-hover:scale-y-110`} />
            ))}
            <path d="M77 190L123 160 169 184 215 134 261 158 307 118 353 144 399 122" className={`fill-none stroke-accent ${move} group-hover:-translate-y-2`} strokeWidth="3" />
        </>
    ),
    // Visitor log: search field and a table
    2: (
        <>
            <rect x="40" y="30" width="400" height="260" rx="10" className={panel} />
            <g className={`${move} group-hover:translate-x-2`}>
                <rect x="60" y="50" width="220" height="34" rx="17" className="fill-none stroke-accent" strokeWidth="2" />
                <path d="M80 62a6 6 0 1 0 .1 0M84 72l6 6" className="fill-none stroke-accent" strokeWidth="2" />
                <rect x="104" y="64" width="90" height="6" rx="3" className="fill-stroke" />
            </g>
            <rect x="340" y="50" width="80" height="34" rx="8" className="fill-accent" />
            {[108, 144, 180, 216, 252].map((y, i) => (
                <g key={y}>
                    <path d={`M60 ${y}H420`} className="stroke-line" />
                    <circle cx="70" cy={y + 18} r="7" className={i === 1 ? 'fill-accent' : 'fill-stroke'} />
                    <rect x="90" y={y + 14} width={[110, 84, 126, 96, 72][i]} height="8" rx="4" className="fill-fg/60" />
                    <rect x="246" y={y + 14} width="70" height="8" rx="4" className="fill-stroke" />
                    <rect x="360" y={y + 9} width="60" height="18" rx="9" className="fill-tint stroke-accent/50" />
                </g>
            ))}
        </>
    ),
    // CR form feeding a document search graph
    3: (
        <>
            <rect x="40" y="30" width="190" height="260" rx="10" className={panel} />
            {[52, 104, 156].map((y) => (
                <g key={y}>
                    <rect x="60" y={y} width="56" height="6" rx="3" className="fill-fg/60" />
                    <rect x="60" y={y + 14} width="150" height="24" rx="5" className="fill-none stroke-stroke" />
                </g>
            ))}
            <rect x="60" y="232" width="86" height="30" rx="15" className="fill-accent" />
            <path d="M230 160H300M300 160L370 80M300 160L400 170M300 160L355 250M370 80L400 170" className="fill-none stroke-accent/60" strokeWidth="2" />
            <circle cx="300" cy="160" r="22" className="fill-tint stroke-accent" strokeWidth="2" />
            <path d="M298 150a8 8 0 1 0 .1 0M304 164l8 8" className="fill-none stroke-accent" strokeWidth="2" />
            {[[350, 52], [378, 144], [334, 224]].map(([x, y], i) => (
                <g key={y} className={`${move} ${['group-hover:-translate-y-2', 'group-hover:translate-x-2', 'group-hover:translate-y-2'][i]}`}>
                    <rect x={x} y={y} width="46" height="56" rx="6" className={panel} />
                    <path d={`M${x + 9} ${y + 16}h28M${x + 9} ${y + 28}h28M${x + 9} ${y + 40}h16`} className="stroke-stroke" strokeWidth="3" />
                </g>
            ))}
        </>
    ),
};

export default function ProjectArt({ id }) {
    return (
        <svg viewBox="0 0 480 290" className="h-full w-full" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
            {art[id]}
        </svg>
    );
}
