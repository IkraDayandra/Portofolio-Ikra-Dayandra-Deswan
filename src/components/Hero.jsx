import { useRef } from 'react';
import { motion } from 'framer-motion';
import { hero } from '../data/portfolio';
import HeroSheets from './HeroSheets';
import { Leader, Download } from './Icons';

const enter = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
});

export default function Hero() {
    const ref = useRef(null);
    const scrollToContact = (e) => {
        e.preventDefault();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            ref={ref}
            className="relative flex min-h-svh items-center overflow-clip px-4 pt-28 pb-12 sm:px-6 lg:px-8 lg:py-24"
        >
            {/* Perspective grid background (see .hero-grid in index.css) */}
            <div className="hero-grid" aria-hidden="true" />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
                <div>
                    <motion.div
                        {...enter(0)}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                        Open to opportunities
                    </motion.div>

                    <motion.h1
                        {...enter(0.1)}
                        className="mb-6 text-[clamp(3.5rem,17.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-fg lg:text-[clamp(5rem,8vw,7.25rem)]"
                    >
                        {hero.name}
                    </motion.h1>

                    <motion.p {...enter(0.2)} className="mb-8 max-w-md text-lg text-fg sm:text-xl">
                        {hero.tagline}
                    </motion.p>

                    <motion.div {...enter(0.3)} className="flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#contact"
                            onClick={scrollToContact}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent [--dot:currentColor] px-7 py-3.5 text-sm font-semibold text-on-accent transition hover:opacity-90 active:scale-95"
                        >
                            Get in touch
                            <Leader />
                        </a>
                        <a
                            href={`${import.meta.env.BASE_URL}cv-ikra-dayandra-deswan.pdf`}
                            download
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-stroke bg-card px-7 py-3.5 text-sm font-semibold text-fg transition hover:border-fg active:scale-95"
                        >
                            Download CV
                            <Download />
                        </a>
                    </motion.div>

                    <motion.p {...enter(0.4)} className="mt-10 max-w-xl border-t border-line pt-4 font-mono text-xs leading-relaxed text-muted">
                        {hero.techLine}
                    </motion.p>
                </div>

                <HeroSheets areaRef={ref} />
            </div>

            <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted lg:flex" aria-hidden="true">
                <span className="font-mono text-xs">Scroll</span>
                <Leader to="down" className="motion-safe:animate-bounce" />
            </div>
        </section>
    );
}
