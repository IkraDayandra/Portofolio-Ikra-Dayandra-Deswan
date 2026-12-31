import { motion, useReducedMotion } from 'framer-motion';
import { valuePillars } from '../data/portfolio';
import { SectionHeading } from './Reveal';

// Every illustration plays once in view and replays (or reacts) on hover.
const ease = [0.22, 1, 0.36, 1];

// Draws a stroke like a pen; opacity hides the round cap before the stroke starts
const draw = (delay, duration = 0.4) => {
    const transition = {
        pathLength: { delay, duration, ease: 'easeInOut' },
        opacity: { delay, duration: 0.01 },
    };
    return {
        hidden: { pathLength: 0, opacity: 0 },
        visible: { pathLength: 1, opacity: 1, transition },
        hover: { pathLength: [0, 1], opacity: [0, 1], transition },
    };
};

// The pages start edge to edge (18 units each way = the 36-unit overlap), so the
// overlap's width stays in step with them as long as all three share this timing.
const slide = (from, closer) => ({
    hidden: from,
    visible: { ...closer.rest, transition: { duration: 0.9, ease } },
    hover: { ...closer.hover, transition: { duration: 0.5, ease } },
});

// Text lines on a page: [x, y, width]
const Lines = ({ rows, className = 'stroke-stroke' }) => <path d={rows.map(([x, y, w]) => `M${x} ${y}h${w}`).join('')} className={className} strokeWidth="5" />;

// Keyed by the icon name in the data file
const art = {
    // Two teams' pages slide together; the overlap is the document they share
    Users: (
        <>
            <motion.g variants={slide({ x: -18 }, { rest: { x: 0 }, hover: { x: 5 } })}>
                <rect x="42" y="8" width="96" height="82" rx="5" className="fill-card stroke-fg" />
                <Lines rows={[[56, 26, 34], [56, 40, 26], [56, 54, 34], [56, 68, 20]]} />
            </motion.g>
            <motion.g variants={slide({ x: 18 }, { rest: { x: 0 }, hover: { x: -5 } })}>
                <rect x="102" y="30" width="96" height="82" rx="5" className="fill-card stroke-fg" />
                <Lines rows={[[150, 50, 34], [150, 64, 24], [150, 78, 34], [150, 92, 18]]} />
            </motion.g>
            <motion.path
                d="M102 35a5 5 0 0 1 5-5h31v55a5 5 0 0 1-5 5h-31z"
                variants={slide({ scaleX: 0 }, { rest: { scaleX: 1 }, hover: { scaleX: 46 / 36 } })}
                className="fill-accent"
            />
            {[[46, 18], [60, 12], [74, 18]].map(([y, w], i) => (
                <motion.path key={y} d={`M111 ${y}h${w}`} variants={draw(0.5 + i * 0.12, 0.25)} className="stroke-on-accent" strokeWidth="5" />
            ))}
        </>
    ),
    // A draft under review, with standard proofreading marks: delete, insert, approve
    FileCheck: (
        <>
            <Lines rows={[[34, 22, 150], [34, 52, 34], [112, 52, 72], [34, 82, 78], [130, 82, 54], [34, 108, 96]]} />
            <Lines rows={[[78, 52, 24]]} className="stroke-fg/50" />
            <g className="stroke-accent" strokeWidth="2.5">
                <motion.path variants={draw(0.2, 0.7)} d="M72 53.5C84 52.5 96 51.5 106 50c12-2 17-9 14-14-3-4.5-10-2-9 5 .7 5 6 8 13 7.5" />
                <motion.path variants={draw(1, 0.3)} d="M114 98l7-12 7 12" />
                <motion.path variants={draw(1.35, 0.3)} d="M108 70h26" strokeWidth="5" />
                <motion.path variants={draw(1.75, 0.35)} d="M199 98l8 10c4-11 10-20 18-28" />
            </g>
        </>
    ),
    // A line of code called out and matched to its line in the document
    Code: (
        <>
            <Lines rows={[[20, 18, 44], [32, 34, 26], [66, 34, 18], [44, 66, 20], [32, 82, 34], [20, 98, 14]]} />
            <Lines rows={[[44, 50, 42]]} className="stroke-accent" />
            <rect x="146" y="8" width="78" height="104" rx="5" className="stroke-fg" />
            <Lines rows={[[160, 26, 34], [160, 44, 50], [160, 58, 42], [160, 94, 28]]} />
            <rect x="93" y="46" width="8" height="8" className="fill-accent" />
            <g className="stroke-accent" strokeLinecap="butt" strokeLinejoin="miter">
                <motion.path variants={draw(0.2, 0.7)} d="M97 50h18v26h23" />
                <motion.path variants={draw(0.85, 0.2)} d="M132.5 70l6 6-6 6" />
            </g>
            <motion.path variants={draw(1.05, 0.4)} d="M160 76h50" className="stroke-accent" strokeWidth="5" />
        </>
    ),
};

export default function ValuePillars() {
    const reduced = useReducedMotion();

    return (
        <section className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="My Value Pillars" />

                <div className="grid overflow-hidden rounded-3xl border border-line bg-card divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
                    {valuePillars.map((pillar) => (
                        <motion.div
                            key={pillar.id}
                            initial={reduced ? 'visible' : 'hidden'}
                            whileInView="visible"
                            whileHover={reduced ? undefined : 'hover'}
                            viewport={{ once: true, amount: 0.4 }}
                            className="p-8"
                        >
                            <svg
                                viewBox="0 0 240 120"
                                className="mb-8 h-32 w-full fill-none"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                {art[pillar.icon]}
                            </svg>
                            <h3 className="mb-3 text-xl font-semibold tracking-tight text-fg">{pillar.title}</h3>
                            <p className="text-sm leading-relaxed text-muted">{pillar.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
