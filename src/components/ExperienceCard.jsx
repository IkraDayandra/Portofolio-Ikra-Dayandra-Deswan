import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, ChevronDown, ChevronUp, Briefcase, FileText, ExternalLink } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function ExperienceCard({ exp, index }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 pb-10 last:pb-0"
        >
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-line" />
            {/* Timeline dot */}
            <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-fg border-2 border-bg" />

            <div className="p-6 rounded-lg bg-card border border-line
                      hover:border-muted  transition-all duration-300">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base font-semibold text-fg">{exp.title}</h3>
                            {exp.status && (
                                <span className="px-2 py-0.5 font-mono text-xs rounded-full text-muted border border-line">
                                    {exp.status}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                            <Briefcase size={13} className="text-muted" />
                            <span className="text-sm font-medium text-muted">{exp.company}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 font-mono text-xs text-muted">
                    <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {exp.date}
                    </span>
                    <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {exp.location}
                    </span>
                </div>

                <p className="mt-3 text-sm text-muted leading-relaxed">{exp.description}</p>

                {/* Expandable responsibilities */}
                <button
                    onClick={() => setExpanded((v) => !v)}
                    className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted hover:text-fg transition-colors cursor-pointer"
                    aria-expanded={expanded}
                >
                    {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {expanded ? 'Show less' : 'Show responsibilities'}
                </button>

                <AnimatePresence initial={false}>
                    {expanded && (
                        <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <ul className="mt-3 space-y-1.5 pl-1">
                                {exp.responsibilities.map((r, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-muted">
                                        <span className="mt-2 w-1 h-1 rounded-full bg-muted flex-shrink-0" />
                                        {r}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {exp.technologies.map((tech) => (
                                    <span key={tech} className="px-2 py-0.5 font-mono text-xs rounded-full bg-bg text-muted border border-line">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Certificate button — only shown if experience has a certificate */}
                            {exp.certificateFile && (
                                <div className="mt-4">
                                    <a
                                        href={`${import.meta.env.BASE_URL}${exp.certificateFile.replace(/^\//, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold
                               border border-line
                               text-fg
                               hover:bg-card
                               transition-all duration-200"
                                    >
                                        <FileText size={13} />
                                        {exp.certificateLabel || 'View Certificate'}
                                    </a>
                                </div>
                            )}

                            {/* Portfolio Link button */}
                            {exp.portfolioLink && (
                                <div className="mt-4">
                                    <a
                                        href={exp.portfolioLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold
                               border border-line
                               text-fg
                               hover:bg-card
                               transition-all duration-200"
                                    >
                                        <ExternalLink size={13} />
                                        {exp.portfolioLabel || 'View Portfolio'}
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
