import { motion } from 'framer-motion';
import { skills } from '../data/portfolio';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function SkillGrid() {
    return (
        <section id="skills" className="py-24 sm:py-32 border-t border-line px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mb-4"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        05 / Toolkit
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-fg mt-3">
                        Technical Skills
                    </h2>
                    <p className="mt-3 text-muted text-sm max-w-xl">
                        Documentation skills backed by hands-on web development experience.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {skills.map((group, i) => (
                        <motion.div
                            key={group.category}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="p-6 rounded-lg bg-card border border-line hover:border-muted  transition-all duration-300"
                        >
                            <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="px-3 py-1.5 font-mono text-xs rounded-full bg-bg text-muted border border-line font-medium"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
