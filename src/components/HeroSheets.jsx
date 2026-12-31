import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

// Bodies are inked with --ink/--soft/--mark so any sheet can turn accent (see .sheet-face)
const bar = 'h-2 rounded-full bg-(--soft)';
const lines = (widths) => widths.map((w, i) => <div key={i} className={bar} style={{ width: w }} />);

// Abstract page bodies only: no readable data
const body = {
    BRD: (
        <div className="space-y-3">
            <div className="h-4 w-3/5 rounded bg-(--ink)" />
            {lines(['100%', '92%', '96%', '70%'])}
            <div className="h-3" />
            {lines(['88%', '100%', '94%', '55%'])}
        </div>
    ),
    FSD: (
        <svg viewBox="0 0 220 240" className="w-full fill-none stroke-(--ink)" strokeWidth="2">
            <rect x="60" y="8" width="100" height="36" rx="18" />
            <path d="M110 44v30M110 122v20H50v24M110 142h60v24" />
            <path d="M110 74l48 24-48 24-48-24z" className="stroke-(--mark)" />
            <rect x="10" y="166" width="80" height="40" rx="6" />
            <rect x="130" y="166" width="80" height="40" rx="6" />
        </svg>
    ),
    TSD: (
        <div className="rounded-lg bg-(--ink)/8 p-4 space-y-4">
            {[[0, 24, 90], [0, 50, 40], [16, 36, 80], [16, 60, 50], [32, 40, 70], [16, 24, 0], [0, 16, 0], [0, 70, 60]].map(([ml, a, b], i) => (
                <div key={i} className="flex gap-2" style={{ marginLeft: ml }}>
                    <div className="h-2.5 rounded-full bg-(--mark)" style={{ width: a }} />
                    <div className="h-2.5 rounded-full bg-(--soft)" style={{ width: b }} />
                </div>
            ))}
        </div>
    ),
    UAT: (
        <div className="space-y-5">
            {['80%', '65%', '90%', '55%', '75%', '60%'].map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                    <div className={`size-5 shrink-0 rounded border-2 grid place-items-center ${i < 4 ? 'border-(--mark)' : 'border-(--soft)'}`}>
                        {i < 4 && <div className="h-2.5 w-1.5 -translate-y-px rotate-45 border-b-2 border-r-2 border-(--mark)" />}
                    </div>
                    <div className={bar} style={{ width: w }} />
                </div>
            ))}
        </div>
    ),
    'User Manual': (
        <div className="space-y-3">
            <svg viewBox="0 0 220 120" className="w-full rounded-lg bg-(--ink)/15 fill-none stroke-(--ink)" strokeWidth="2">
                <circle cx="160" cy="36" r="14" />
                <path d="M16 104l58-60 40 42 24-22 66 40" />
            </svg>
            <div className="h-2" />
            {lines(['70%', '100%', '92%', '84%'])}
        </div>
    ),
};

const labels = Object.keys(body); // bottom of the stack first
const TOP = labels.length - 1;
const TURN_MS = 4000;

// Resting place of each slot in the stack, 0 = bottom
const place = (slot) => ({ x: (slot - 2) * 34, z: (slot - 2) * 80 });

// On load the sheets drop onto the stack one by one, BRD first
const above = (slot) => ({ x: place(slot).x, z: place(slot).z + 380, opacity: 0 });
const land = (slot) => {
    const delay = 0.3 + slot * 0.25;
    return {
        ...place(slot),
        opacity: 1,
        transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1], opacity: { delay, duration: 0.3 } },
    };
};

// The front sheet slides out, then slips back in at the bottom while the rest move up one
const toBottom = {
    x: [null, -150, -230, place(0).x],
    z: [null, place(TOP).z, place(0).z, place(0).z],
    opacity: [null, 0, 0, 1],
    transition: { duration: 1.2, times: [0, 0.45, 0.46, 1], ease: 'easeInOut' },
};
const moveUp = (slot) => ({
    ...place(slot),
    opacity: 1,
    transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSheets({ areaRef }) {
    const reduced = useReducedMotion();
    const ref = useRef(null);
    const inView = useInView(ref);
    const enteredAt = useRef('');
    const [paused, setPaused] = useState(false);
    const [turn, setTurn] = useState(0);

    useEffect(() => {
        if (reduced || paused || !inView) return;
        const timer = setInterval(() => { if (!document.hidden) setTurn((t) => t + 1); }, TURN_MS);
        return () => clearInterval(timer);
    }, [reduced, paused, inView]);

    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const spring = { stiffness: 80, damping: 18 };
    const rotateY = useSpring(px, spring);
    const rotateX = useSpring(py, spring);

    useEffect(() => {
        const area = areaRef.current;
        if (!area || reduced) return;
        const move = (e) => {
            if (e.pointerType !== 'mouse') return;
            const r = area.getBoundingClientRect();
            px.set(((e.clientX - r.left) / r.width - 0.5) * 14);
            py.set(((e.clientY - r.top) / r.height - 0.5) * -10);
        };
        const reset = () => { px.set(0); py.set(0); };
        area.addEventListener('pointermove', move);
        area.addEventListener('pointerleave', reset);
        return () => {
            area.removeEventListener('pointermove', move);
            area.removeEventListener('pointerleave', reset);
        };
    }, [areaRef, reduced, px, py]);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            // Only real movement pauses; a cursor that was already resting here should not
            onPointerEnter={(e) => { enteredAt.current = `${e.clientX},${e.clientY}`; }}
            onPointerMove={(e) => { if (enteredAt.current !== `${e.clientX},${e.clientY}`) setPaused(true); }}
            onPointerLeave={() => setPaused(false)}
            className="relative mx-auto h-[350px] w-full sm:h-[450px] xl:h-[600px]"
        >
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[560px] -translate-x-1/2 -translate-y-1/2 scale-[0.6] sm:scale-75 xl:scale-100">
                <div className="sheet-float h-full w-full [perspective:2000px]">
                    <motion.div className="pointer-events-none relative h-full w-full [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
                        <div className="absolute left-[145px] top-[120px] h-[360px] w-[270px] [transform-style:preserve-3d] [transform:rotateX(52deg)_rotateZ(-38deg)]">
                            {labels.map((label, i) => {
                                const slot = (i + turn) % labels.length;
                                return (
                                    <motion.div
                                        key={label}
                                        className="sheet pointer-events-auto absolute inset-0 [transform-style:preserve-3d]"
                                        initial={above(i)}
                                        animate={turn === 0 ? land(slot) : slot === 0 ? toBottom : moveUp(slot)}
                                    >
                                        <div
                                            data-front={slot === TOP}
                                            className="sheet-face flex h-full flex-col justify-between rounded-xl border p-6 shadow-[-18px_22px_40px_-18px_rgba(0,0,0,0.35)]"
                                        >
                                            {body[label]}
                                            <span className="font-mono text-2xl font-medium leading-none text-(--ink)">
                                                {label}
                                            </span>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
