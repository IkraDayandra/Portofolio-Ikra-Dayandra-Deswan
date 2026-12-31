import { motion } from 'framer-motion';

export default function Reveal({ delay = 0, className, children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Title followed by a drafting dimension line
export function SectionHeading({ title, children }) {
    return (
        <Reveal className="mb-12 sm:mb-16">
            <div className="flex items-center gap-6">
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] text-fg">{title}</h2>
                <div className="hidden sm:flex flex-1 items-center" aria-hidden="true">
                    <span className="h-px flex-1 bg-line" />
                    <span className="h-3 w-px bg-stroke" />
                </div>
            </div>
            {children && <p className="mt-4 text-muted max-w-xl">{children}</p>}
        </Reveal>
    );
}
