import { motion } from 'framer-motion';
import { Users, FileCheck, Code } from 'lucide-react';
import { valuePillars } from '../data/portfolio';

const iconMap = { Users, FileCheck, Code };

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function ValuePillars() {
    return (
        <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-line">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        02 / What I Bring
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-fg mt-3">
                        My Value Pillars
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {valuePillars.map((pillar, i) => {
                        const Icon = iconMap[pillar.icon];
                        return (
                            <motion.div
                                key={pillar.id}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="p-6 rounded-lg bg-card border border-line
                           hover:border-muted 
                           transition-all duration-300 group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-bg border border-line flex items-center justify-center mb-4
                                 transition-colors">
                                    {Icon && <Icon size={20} className="text-muted" />}
                                </div>
                                <h3 className="text-base font-semibold text-fg mb-2">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-muted leading-relaxed">
                                    {pillar.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
