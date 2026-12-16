import { motion } from 'framer-motion';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { hero } from '../data/portfolio';

export default function Hero() {
    const scrollToContact = (e) => {
        e.preventDefault();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center relative"
        >
            {/* Perspective grid background (see .hero-grid in index.css) */}
            <div className="hero-grid" aria-hidden="true" />

            <div className="relative max-w-5xl mx-auto">
                {/* Availability badge */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-line bg-card text-muted font-mono text-xs"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                    Open to opportunities
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="font-semibold text-fg mb-6 leading-[1.02] tracking-[-0.04em]"
                    style={{ fontSize: 'clamp(2.75rem, 8vw, 6rem)' }}
                >
                    {hero.name}
                </motion.h1>

                {/* Tech line */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="font-mono text-sm sm:text-base text-muted mb-4"
                >
                    {hero.techLine}
                </motion.p>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-base sm:text-lg text-muted mb-10 max-w-xl mx-auto"
                >
                    {hero.tagline}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-3 justify-center items-center"
                >
                    <a
                        href="#contact"
                        onClick={scrollToContact}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-fg text-bg font-semibold text-sm
                       hover:opacity-85 active:scale-95 transition-all duration-200"
                    >
                        <Mail size={16} />
                        Get in touch
                    </a>
                    <a
                        href={`${import.meta.env.BASE_URL}cv-ikra-dayandra-deswan.pdf`}
                        download
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line
                       text-fg font-semibold text-sm
                       hover:border-muted
                       active:scale-95 transition-all duration-200"
                    >
                        <Download size={16} />
                        Download CV
                    </a>
                </motion.div>
            </div>

            {/* Scroll hint */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted"
                aria-hidden="true"
            >
                <span className="font-mono text-xs">Scroll</span>
                <ArrowDown size={16} className="motion-safe:animate-bounce" />
            </motion.div>
        </section>
    );
}
