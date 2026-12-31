import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { experiences } from '../data/portfolio';
import ExperienceCard from './ExperienceCard';
import { SectionHeading } from './Reveal';

export default function Experience() {
    const ref = useRef(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.7'] });
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    return (
        <section id="experience" className="border-t border-line px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title="Experience" />

                <div ref={ref} className="relative">
                    <div className="absolute inset-y-0 left-0 w-0.5 bg-line md:left-64" aria-hidden="true">
                        <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: reduced ? 1 : fill }} />
                    </div>
                    {experiences.map((exp) => (
                        <ExperienceCard key={exp.id} exp={exp} />
                    ))}
                </div>
            </div>
        </section>
    );
}
